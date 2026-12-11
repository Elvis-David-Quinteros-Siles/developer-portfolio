package httpapi

import (
	"log/slog"
	"time"

	"github.com/gin-gonic/gin"
)

// NewRouter builds the Gin engine with the middleware chain and every route
// from CONTRACTS §3. jwtSecret is used by the admin JWT middleware
// (defense in depth, ADR-0004).
func NewRouter(h *Handlers, log *slog.Logger, jwtSecret string) *gin.Engine {
	r := gin.New()
	r.RedirectTrailingSlash = true

	r.Use(RequestID(), Logging(log), Recovery(log))

	r.NoRoute(func(c *gin.Context) {
		writeProblem(c, 404, "Not Found", "the requested route does not exist")
	})
	r.HandleMethodNotAllowed = true
	r.NoMethod(func(c *gin.Context) {
		writeProblem(c, 405, "Method Not Allowed", "the method is not allowed on this route")
	})

	// Health probes live outside /api/v1 (CONTRACTS §3).
	r.GET("/healthz", h.Healthz)
	r.GET("/readyz", h.Readyz)

	v1 := r.Group("/api/v1")
	{
		// Public live snapshot for the frontend's "live system" view.
		v1.GET("/status", NewStatusHandler(h.pool, time.Now))

		// Content reads are localized: ?lang= → Content-Language (docs/I18N-CONTENT.md).
		content := v1.Group("", Localize())
		{
			content.GET("/profile", h.GetProfile)
			content.GET("/projects", h.ListProjects)
			content.GET("/projects/:slug", h.GetProject)
			content.GET("/skills", h.ListSkills)
			content.GET("/experience", h.ListExperience)
			content.GET("/architecture", h.ListArchitecture)
			content.GET("/certifications", h.ListCertifications)
			content.GET("/education", h.ListEducation)
			// Grounded answers about this content, streamed (SSE).
			content.POST("/assistant", h.Ask)
		}
		v1.POST("/contact", h.SubmitContact)
		v1.POST("/auth/login", h.Login)

		v1.GET("/openapi.yaml", h.OpenAPISpec)
		v1.GET("/docs", h.SwaggerUI)

		admin := v1.Group("/admin", JWTAuth(jwtSecret))
		{
			admin.GET("/contact-messages", h.ListContactMessages)
		}
	}

	return r
}
