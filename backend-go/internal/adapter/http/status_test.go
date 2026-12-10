package httpapi

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
)

type fakePinger struct{ err error }

func (f fakePinger) Ping(context.Context) error { return f.err }

func serveStatus(t *testing.T, db Pinger) (*httptest.ResponseRecorder, systemStatusDTO) {
	t.Helper()
	gin.SetMode(gin.TestMode)
	r := gin.New()
	fixed := time.Date(2026, 12, 9, 12, 0, 0, 0, time.UTC)
	r.GET("/api/v1/status", NewStatusHandler(db, func() time.Time { return fixed }))

	rec := httptest.NewRecorder()
	r.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/api/v1/status", nil))

	var body struct {
		Data systemStatusDTO `json:"data"`
	}
	if err := json.Unmarshal(rec.Body.Bytes(), &body); err != nil {
		t.Fatalf("invalid JSON: %v", err)
	}
	return rec, body.Data
}

func TestStatusAllUp(t *testing.T) {
	rec, data := serveStatus(t, fakePinger{})

	if rec.Code != http.StatusOK {
		t.Fatalf("status code = %d, want 200", rec.Code)
	}
	if got := data.Services["postgres"]; got.Status != "up" || got.LatencyMS == nil {
		t.Fatalf("postgres = %+v, want up with latency", got)
	}
	if data.Services["go-api"].Status != "up" {
		t.Fatalf("go-api should be up")
	}
	if rec.Header().Get("Cache-Control") != "no-store" {
		t.Fatalf("status must not be cached")
	}
	if !strings.HasPrefix(rec.Header().Get("Server-Timing"), "db;dur=") {
		t.Fatalf("missing Server-Timing header")
	}
	if !data.CheckedAt.Equal(time.Date(2026, 12, 9, 12, 0, 0, 0, time.UTC)) {
		t.Fatalf("checked_at = %v", data.CheckedAt)
	}
}

func TestStatusDatabaseDown(t *testing.T) {
	rec, data := serveStatus(t, fakePinger{err: errors.New("connection refused")})

	if rec.Code != http.StatusOK {
		t.Fatalf("status code = %d, want 200 with degraded body", rec.Code)
	}
	if got := data.Services["postgres"]; got.Status != "down" || got.LatencyMS != nil {
		t.Fatalf("postgres = %+v, want down without latency", got)
	}
}
