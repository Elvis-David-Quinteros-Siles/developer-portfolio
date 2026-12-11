package domain

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"time"
	"unicode/utf8"
)

// AskMode selects what the portfolio assistant does with the visitor text.
type AskMode string

const (
	// AskQuestion answers a free question about the portfolio.
	AskQuestion AskMode = "question"
	// AskJobFit evaluates a pasted job description against the portfolio.
	AskJobFit AskMode = "job"
)

// Assistant input length rules (domain invariants). The caps keep every
// request inside the LLM provider's per-minute token budget.
const (
	AskTextMin        = 3
	AskQuestionMax    = 500
	AskJobDescription = 4000
)

// AskRequest is the value object a visitor sends to the assistant.
type AskRequest struct {
	Mode   AskMode
	Text   string
	Locale Locale
}

// Normalize trims the text and defaults an empty mode to AskQuestion.
func (r *AskRequest) Normalize() {
	r.Text = strings.TrimSpace(r.Text)
	if r.Mode == "" {
		r.Mode = AskQuestion
	}
}

// Validate enforces the assistant input rules.
func (r AskRequest) Validate() *ValidationError {
	fields := map[string]string{}
	maxLen := AskQuestionMax
	switch r.Mode {
	case AskQuestion:
	case AskJobFit:
		maxLen = AskJobDescription
	default:
		fields["mode"] = "mode must be either question or job"
	}
	if n := utf8.RuneCountInString(r.Text); n < AskTextMin || n > maxLen {
		fields["text"] = fmt.Sprintf("text must be between %d and %d characters", AskTextMin, maxLen)
	}
	if len(fields) > 0 {
		return NewValidationError(fields)
	}
	return nil
}

// ChatMessage is one turn of an LLM conversation.
type ChatMessage struct {
	Role    string // "system" | "user"
	Content string
}

// ChatRequest is a provider-agnostic completion request.
type ChatRequest struct {
	Messages    []ChatMessage
	MaxTokens   int
	Temperature float64
}

// ChatModel is the outbound port to a streaming LLM. StreamChat calls onDelta
// for every text fragment, in order, and returns the model that answered. If
// onDelta returns an error the stream is aborted with that error.
type ChatModel interface {
	StreamChat(ctx context.Context, req ChatRequest, onDelta func(string) error) (model string, err error)
}

// ErrAssistantUnavailable signals that the assistant is not configured or
// the LLM provider failed. Maps to 503.
var ErrAssistantUnavailable = errors.New("assistant unavailable")

// AssistantBusyError signals that the provider's quota is exhausted for now.
// Maps to 429 with Retry-After.
type AssistantBusyError struct {
	RetryAfter time.Duration
}

func (e *AssistantBusyError) Error() string {
	return fmt.Sprintf("assistant busy, retry after %s", e.RetryAfter)
}
