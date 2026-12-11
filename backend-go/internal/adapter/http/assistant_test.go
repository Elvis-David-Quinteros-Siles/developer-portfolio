package httpapi

import (
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"

	"github.com/portfolio/backend-go/internal/usecase"
)

func TestAsk_DisabledAssistantIs503(t *testing.T) {
	gin.SetMode(gin.TestMode)
	h := &Handlers{assistant: usecase.NewAssistant(nil, nil, nil), log: slog.New(slog.NewTextHandler(io.Discard, nil))}
	r := gin.New()
	r.POST("/api/v1/assistant", h.Ask)

	w := httptest.NewRecorder()
	r.ServeHTTP(w, httptest.NewRequest(http.MethodPost, "/api/v1/assistant", strings.NewReader(`{"text":"hola"}`)))

	if w.Code != http.StatusServiceUnavailable {
		t.Fatalf("status = %d", w.Code)
	}
	if ct := w.Header().Get("Content-Type"); !strings.HasPrefix(ct, "application/problem+json") {
		t.Fatalf("content-type = %q", ct)
	}
}

func TestSSESink_WritesSourcesBeforeFirstDelta(t *testing.T) {
	gin.SetMode(gin.TestMode)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	sink := &sseSink{c: c}

	_ = sink.Sources([]usecase.AskSource{{ID: "P1", Kind: "project", Ref: "aml", Label: "AML"}})
	if w.Body.Len() != 0 {
		t.Fatal("nothing must be written before the first delta")
	}
	_ = sink.Delta("Hola")
	_ = sink.Delta(" [P1]")

	body := w.Body.String()
	want := "event: sources\ndata: [{\"id\":\"P1\",\"kind\":\"project\",\"ref\":\"aml\",\"label\":\"AML\"}]\n\n" +
		"event: delta\ndata: {\"t\":\"Hola\"}\n\n" +
		"event: delta\ndata: {\"t\":\" [P1]\"}\n\n"
	if body != want {
		t.Fatalf("body =\n%s\nwant\n%s", body, want)
	}
	if got := w.Header().Get("X-Accel-Buffering"); got != "no" {
		t.Fatalf("X-Accel-Buffering = %q", got)
	}
}
