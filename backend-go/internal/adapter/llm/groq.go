// Package llm implements the domain.ChatModel port against an
// OpenAI-compatible streaming chat completions API (Groq).
package llm

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log/slog"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/portfolio/backend-go/internal/domain"
)

// DefaultBaseURL is Groq's OpenAI-compatible endpoint.
const DefaultBaseURL = "https://api.groq.com/openai/v1"

// defaultRetryAfter is used when a 429 carries no usable Retry-After.
const defaultRetryAfter = 30 * time.Second

// Client streams chat completions. Models are tried in order: each model has
// its own per-minute token bucket at the provider, so when the first one is
// rate limited (429) or failing (5xx) the next one answers instead.
type Client struct {
	baseURL string
	apiKey  string
	models  []string
	effort  string
	http    *http.Client
	log     *slog.Logger
}

// New builds the client. models must not be empty. effort is the reasoning
// effort for gpt-oss models (low, medium, high; empty means medium, which
// in evaluation removed the citation errors "low" made).
func New(baseURL, apiKey string, models []string, effort string, log *slog.Logger) *Client {
	if effort == "" {
		effort = "medium"
	}
	if baseURL == "" {
		baseURL = DefaultBaseURL
	}
	return &Client{
		baseURL: strings.TrimRight(baseURL, "/"),
		apiKey:  apiKey,
		models:  models,
		effort:  effort,
		// No overall timeout: the caller's context bounds the stream.
		http: &http.Client{Transport: &http.Transport{
			Proxy:                 http.ProxyFromEnvironment,
			TLSHandshakeTimeout:   10 * time.Second,
			ResponseHeaderTimeout: 20 * time.Second,
			IdleConnTimeout:       90 * time.Second,
			MaxIdleConnsPerHost:   4,
		}},
		log: log,
	}
}

type chatMessage struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

type chatRequest struct {
	Model               string        `json:"model"`
	Messages            []chatMessage `json:"messages"`
	Stream              bool          `json:"stream"`
	MaxCompletionTokens int           `json:"max_completion_tokens,omitempty"`
	Temperature         float64       `json:"temperature"`
	// Reasoning models (gpt-oss): think briefly and keep the reasoning out
	// of the stream; only the final answer reaches the visitor.
	ReasoningEffort  string `json:"reasoning_effort,omitempty"`
	IncludeReasoning *bool  `json:"include_reasoning,omitempty"`
	// Other reasoning models (qwen): same goal, different parameter.
	ReasoningFormat string `json:"reasoning_format,omitempty"`
}

type usage struct {
	PromptTokens     int `json:"prompt_tokens"`
	CompletionTokens int `json:"completion_tokens"`
}

type chatChunk struct {
	// Groq reports token usage in the last chunk.
	XGroq *struct {
		Usage *usage `json:"usage"`
	} `json:"x_groq"`
	Usage   *usage `json:"usage"`
	Choices []struct {
		Delta struct {
			Content string `json:"content"`
		} `json:"delta"`
	} `json:"choices"`
	Error *struct {
		Message string `json:"message"`
	} `json:"error"`
}

// StreamChat implements domain.ChatModel.
func (c *Client) StreamChat(ctx context.Context, req domain.ChatRequest, onDelta func(string) error) (string, error) {
	var busy *domain.AssistantBusyError
	for _, model := range c.models {
		resp, err := c.post(ctx, model, req)
		if err != nil {
			if ctx.Err() != nil {
				return model, ctx.Err()
			}
			c.log.WarnContext(ctx, "llm request failed", "model", model, "error", err.Error())
			continue
		}
		switch {
		case resp.StatusCode == http.StatusOK:
			used, err := readStream(resp.Body, onDelta)
			resp.Body.Close()
			if used != nil {
				c.log.InfoContext(ctx, "llm answer",
					"model", model, "prompt_tokens", used.PromptTokens, "completion_tokens", used.CompletionTokens)
			}
			return model, err
		case resp.StatusCode == http.StatusTooManyRequests:
			wait := retryAfter(resp.Header.Get("Retry-After"))
			if busy == nil || wait < busy.RetryAfter {
				busy = &domain.AssistantBusyError{RetryAfter: wait}
			}
			c.log.InfoContext(ctx, "llm model rate limited, trying next", "model", model, "retry_after", wait.String())
		default:
			body, _ := io.ReadAll(io.LimitReader(resp.Body, 512))
			c.log.WarnContext(ctx, "llm model failed", "model", model, "status", resp.StatusCode, "body", string(body))
		}
		resp.Body.Close()
	}
	if busy != nil {
		return "", busy
	}
	return "", domain.ErrAssistantUnavailable
}

func (c *Client) post(ctx context.Context, model string, req domain.ChatRequest) (*http.Response, error) {
	msgs := make([]chatMessage, len(req.Messages))
	for i, m := range req.Messages {
		msgs[i] = chatMessage{Role: m.Role, Content: m.Content}
	}
	body := chatRequest{
		Model:               model,
		Messages:            msgs,
		Stream:              true,
		MaxCompletionTokens: req.MaxTokens,
		Temperature:         req.Temperature,
	}
	switch {
	case strings.HasPrefix(model, "openai/gpt-oss"):
		no := false
		body.ReasoningEffort = c.effort
		body.IncludeReasoning = &no
	case strings.HasPrefix(model, "qwen/"):
		body.ReasoningFormat = "hidden"
	}
	payload, err := json.Marshal(body)
	if err != nil {
		return nil, err
	}
	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, c.baseURL+"/chat/completions", bytes.NewReader(payload))
	if err != nil {
		return nil, err
	}
	httpReq.Header.Set("Authorization", "Bearer "+c.apiKey)
	httpReq.Header.Set("Content-Type", "application/json")
	httpReq.Header.Set("Accept", "text/event-stream")
	return c.http.Do(httpReq)
}

// readStream parses the server-sent events of a streamed completion and
// returns the token usage when the provider reports it.
func readStream(r io.Reader, onDelta func(string) error) (*usage, error) {
	var used *usage
	sc := bufio.NewScanner(r)
	sc.Buffer(make([]byte, 64*1024), 1024*1024)
	for sc.Scan() {
		line := sc.Text()
		data, ok := strings.CutPrefix(line, "data:")
		if !ok {
			continue
		}
		data = strings.TrimSpace(data)
		if data == "[DONE]" {
			return used, nil
		}
		var chunk chatChunk
		if err := json.Unmarshal([]byte(data), &chunk); err != nil {
			return used, fmt.Errorf("llm stream: %w", err)
		}
		if chunk.Error != nil {
			return used, fmt.Errorf("%w: %s", domain.ErrAssistantUnavailable, chunk.Error.Message)
		}
		if chunk.XGroq != nil && chunk.XGroq.Usage != nil {
			used = chunk.XGroq.Usage
		} else if chunk.Usage != nil {
			used = chunk.Usage
		}
		for _, choice := range chunk.Choices {
			if choice.Delta.Content == "" {
				continue
			}
			if err := onDelta(choice.Delta.Content); err != nil {
				return used, err
			}
		}
	}
	if err := sc.Err(); err != nil {
		return used, fmt.Errorf("llm stream: %w", err)
	}
	return used, errors.New("llm stream: ended without [DONE]")
}

func retryAfter(header string) time.Duration {
	if secs, err := strconv.ParseFloat(strings.TrimSpace(header), 64); err == nil && secs > 0 {
		return time.Duration(secs * float64(time.Second))
	}
	return defaultRetryAfter
}
