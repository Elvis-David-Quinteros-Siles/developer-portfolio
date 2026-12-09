package httpapi

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"

	"github.com/portfolio/backend-go/internal/domain"
)

func TestLocalize(t *testing.T) {
	gin.SetMode(gin.TestMode)
	cases := map[string]domain.Locale{
		"/x":            domain.DefaultLocale,
		"/x?lang=en":    "en",
		"/x?lang=en-US": "en",
		"/x?lang=zz":    domain.DefaultLocale,
	}
	for url, want := range cases {
		r := gin.New()
		var got domain.Locale
		r.GET("/x", Localize(), func(c *gin.Context) {
			got = requestLocale(c)
			c.Status(http.StatusNoContent)
		})

		w := httptest.NewRecorder()
		r.ServeHTTP(w, httptest.NewRequest(http.MethodGet, url, nil))

		if got != want {
			t.Errorf("%s: locale = %q, want %q", url, got, want)
		}
		if h := w.Header().Get("Content-Language"); h != string(want) {
			t.Errorf("%s: Content-Language = %q, want %q", url, h, want)
		}
	}
}

func TestRequestLocale_DefaultsWithoutMiddleware(t *testing.T) {
	c, _ := gin.CreateTestContext(httptest.NewRecorder())
	if got := requestLocale(c); got != domain.DefaultLocale {
		t.Errorf("requestLocale = %q, want %q", got, domain.DefaultLocale)
	}
}
