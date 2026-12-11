package llm

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/portfolio/backend-go/internal/domain"
)

func quietLog() *slog.Logger { return slog.New(slog.NewTextHandler(io.Discard, nil)) }

func streamBody(parts ...string) string {
	var b strings.Builder
	for _, p := range parts {
		chunk, _ := json.Marshal(map[string]any{"choices": []any{map[string]any{"delta": map[string]string{"content": p}}}})
		b.WriteString("data: " + string(chunk) + "\n\n")
	}
	b.WriteString("data: [DONE]\n\n")
	return b.String()
}

func collect(t *testing.T, c *Client) (string, string, error) {
	t.Helper()
	var got strings.Builder
	model, err := c.StreamChat(context.Background(), domain.ChatRequest{
		Messages: []domain.ChatMessage{{Role: "user", Content: "hola"}}, MaxTokens: 50,
	}, func(d string) error { got.WriteString(d); return nil })
	return got.String(), model, err
}

func TestStreamChat_ConcatenatesDeltas(t *testing.T) {
	var body map[string]any
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Authorization") != "Bearer k" {
			t.Errorf("missing bearer token")
		}
		_ = json.NewDecoder(r.Body).Decode(&body)
		w.Header().Set("Content-Type", "text/event-stream")
		_, _ = io.WriteString(w, streamBody("Hola ", "mundo"))
	}))
	defer srv.Close()

	text, model, err := collect(t, New(srv.URL, "k", []string{"openai/gpt-oss-120b"}, "", quietLog()))
	if err != nil || text != "Hola mundo" || model != "openai/gpt-oss-120b" {
		t.Fatalf("text=%q model=%q err=%v", text, model, err)
	}
	if body["stream"] != true || body["include_reasoning"] != false || body["reasoning_effort"] != "medium" {
		t.Fatalf("unexpected request body: %v", body)
	}
}

func TestStreamChat_FallsBackWhenFirstModelIsRateLimited(t *testing.T) {
	var seen []string
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		var body struct{ Model string }
		_ = json.NewDecoder(r.Body).Decode(&body)
		seen = append(seen, body.Model)
		if body.Model == "big" {
			w.Header().Set("Retry-After", "12")
			w.WriteHeader(http.StatusTooManyRequests)
			return
		}
		_, _ = io.WriteString(w, streamBody("ok"))
	}))
	defer srv.Close()

	text, model, err := collect(t, New(srv.URL, "k", []string{"big", "small"}, "", quietLog()))
	if err != nil || text != "ok" || model != "small" {
		t.Fatalf("text=%q model=%q err=%v seen=%v", text, model, err, seen)
	}
}

func TestStreamChat_AllModelsBusyReportsRetryAfter(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Retry-After", "7")
		w.WriteHeader(http.StatusTooManyRequests)
	}))
	defer srv.Close()

	_, _, err := collect(t, New(srv.URL, "k", []string{"a", "b"}, "", quietLog()))
	var busy *domain.AssistantBusyError
	if !errors.As(err, &busy) || busy.RetryAfter != 7*time.Second {
		t.Fatalf("expected busy 7s, got %v", err)
	}
}

func TestStreamChat_ServerErrorIsUnavailable(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusInternalServerError)
	}))
	defer srv.Close()

	_, _, err := collect(t, New(srv.URL, "k", []string{"a"}, "", quietLog()))
	if !errors.Is(err, domain.ErrAssistantUnavailable) {
		t.Fatalf("expected ErrAssistantUnavailable, got %v", err)
	}
}

func TestStreamChat_TruncatedStreamIsAnError(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		_, _ = io.WriteString(w, strings.TrimSuffix(streamBody("medio"), "data: [DONE]\n\n"))
	}))
	defer srv.Close()

	text, _, err := collect(t, New(srv.URL, "k", []string{"a"}, "", quietLog()))
	if err == nil || text != "medio" {
		t.Fatalf("text=%q err=%v", text, err)
	}
}
