package httpapi

import (
	"context"
	"fmt"
	"math"
	"time"

	"github.com/gin-gonic/gin"
)

// statusTimeout bounds the database probe so a slow Postgres never stalls
// the public status endpoint.
const statusTimeout = 2 * time.Second

// serviceStatus is the state of one component as seen by go-api.
type serviceStatus struct {
	Status    string   `json:"status"` // "up" | "down"
	LatencyMS *float64 `json:"latency_ms,omitempty"`
}

// systemStatusDTO is the public, non-sensitive health snapshot used by the
// "live system" view of the frontend. Reaching this handler already proves
// nginx, gateway and go-api are serving; Postgres is probed explicitly.
type systemStatusDTO struct {
	Services  map[string]serviceStatus `json:"services"`
	ServerMS  float64                  `json:"server_ms"`
	CheckedAt time.Time                `json:"checked_at"`
}

// Pinger is the minimal dependency of the status probe (pgxpool.Pool fits).
type Pinger interface {
	Ping(ctx context.Context) error
}

// roundMS converts a duration to milliseconds with two decimals.
func roundMS(d time.Duration) float64 {
	return math.Round(float64(d.Microseconds())/10) / 100
}

// NewStatusHandler builds GET /api/v1/status. It always answers 200 with
// per-service status so the UI can show a degraded component instead of a
// generic error; Server-Timing exposes the same numbers to the browser.
func NewStatusHandler(db Pinger, now func() time.Time) gin.HandlerFunc {
	return func(c *gin.Context) {
		start := time.Now()

		ctx, cancel := context.WithTimeout(c.Request.Context(), statusTimeout)
		defer cancel()

		dbStart := time.Now()
		dbErr := db.Ping(ctx)
		dbMS := roundMS(time.Since(dbStart))

		pg := serviceStatus{Status: "up", LatencyMS: &dbMS}
		if dbErr != nil {
			pg = serviceStatus{Status: "down"}
		}

		serverMS := roundMS(time.Since(start))
		c.Header("Cache-Control", "no-store")
		c.Header("Server-Timing", fmt.Sprintf("db;dur=%.2f, app;dur=%.2f", dbMS, serverMS))
		writeData(c, 200, systemStatusDTO{
			Services: map[string]serviceStatus{
				"go-api":   {Status: "up"},
				"postgres": pg,
			},
			ServerMS:  serverMS,
			CheckedAt: now().UTC(),
		})
	}
}
