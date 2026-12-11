package httpapi

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"math"
	"net/http"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"

	"github.com/portfolio/backend-go/internal/domain"
	"github.com/portfolio/backend-go/internal/usecase"
)

// The answer streams for longer than the server-wide WriteTimeout allows;
// this handler extends its own write deadline instead of relaxing it for
// every route.
const (
	askTimeout       = 60 * time.Second
	askWriteDeadline = askTimeout + 15*time.Second
)

type askRequest struct {
	Mode string `json:"mode"`
	Text string `json:"text"`
}

type askSourceDTO struct {
	ID    string `json:"id"`
	Kind  string `json:"kind"`
	Ref   string `json:"ref"`
	Label string `json:"label"`
}

// sseSink writes the answer as Server-Sent Events. Nothing is written until
// the first fragment arrives, so a failure before that point can still be
// answered with a regular RFC 7807 problem.
type sseSink struct {
	c       *gin.Context
	sources []usecase.AskSource
	started bool
}

func (s *sseSink) Sources(sources []usecase.AskSource) error {
	s.sources = sources
	return nil
}

func (s *sseSink) Delta(text string) error {
	if !s.started {
		s.started = true
		h := s.c.Writer.Header()
		h.Set("Content-Type", "text/event-stream; charset=utf-8")
		h.Set("Cache-Control", "no-cache, no-transform")
		// nginx must pass every event through as it arrives.
		h.Set("X-Accel-Buffering", "no")
		s.c.Writer.WriteHeader(http.StatusOK)

		dto := make([]askSourceDTO, len(s.sources))
		for i, src := range s.sources {
			dto[i] = askSourceDTO{ID: src.ID, Kind: src.Kind, Ref: src.Ref, Label: src.Label}
		}
		if err := s.event("sources", dto); err != nil {
			return err
		}
	}
	return s.event("delta", map[string]string{"t": text})
}

func (s *sseSink) event(name string, payload any) error {
	data, err := json.Marshal(payload)
	if err != nil {
		return err
	}
	if _, err := fmt.Fprintf(s.c.Writer, "event: %s\ndata: %s\n\n", name, data); err != nil {
		return err
	}
	s.c.Writer.Flush()
	return nil
}

// Ask handles POST /api/v1/assistant: a grounded answer about the portfolio
// (mode "question") or a job-description fit report (mode "job"), streamed
// as Server-Sent Events: `sources`, then `delta`*, then `done` or `error`.
func (h *Handlers) Ask(c *gin.Context) {
	if h.assistant == nil || !h.assistant.Enabled() {
		writeProblem(c, 503, "Service Unavailable", "the assistant is not available right now")
		return
	}
	var req askRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		writeProblem(c, 400, "Bad Request", "invalid request body: "+err.Error())
		return
	}

	_ = http.NewResponseController(c.Writer).SetWriteDeadline(time.Now().Add(askWriteDeadline))
	ctx, cancel := context.WithTimeout(c.Request.Context(), askTimeout)
	defer cancel()

	sink := &sseSink{c: c}
	result, err := h.assistant.Ask(ctx, domain.AskRequest{
		Mode:   domain.AskMode(req.Mode),
		Text:   req.Text,
		Locale: requestLocale(c),
	}, sink)

	if err != nil {
		if errors.Is(err, context.Canceled) && c.Request.Context().Err() != nil {
			return // the visitor closed the panel
		}
		h.log.WarnContext(c.Request.Context(), "assistant failed",
			"request_id", c.GetString(requestIDKey), "started", sink.started, "error", err.Error())
		if sink.started {
			_ = sink.event("error", map[string]string{"detail": "the answer was interrupted"})
			return
		}
		var busy *domain.AssistantBusyError
		switch {
		case errors.As(err, &busy):
			c.Header("Retry-After", strconv.Itoa(int(math.Ceil(busy.RetryAfter.Seconds()))))
			writeProblem(c, 429, "Too Many Requests", "the assistant is busy, please retry shortly")
		case errors.Is(err, domain.ErrAssistantUnavailable):
			writeProblem(c, 503, "Service Unavailable", "the assistant is not available right now")
		default:
			h.fail(c, err)
		}
		return
	}
	_ = sink.event("done", map[string]any{"model": result.Model, "cached": result.Cached})
}
