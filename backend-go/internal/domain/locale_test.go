package domain

import "testing"

func TestParseLocale(t *testing.T) {
	cases := map[string]Locale{
		"":        DefaultLocale,
		"es":      "es",
		"en":      "en",
		"EN":      "en",
		" en ":    "en",
		"en-US":   "en",
		"en_GB":   "en",
		"fr":      DefaultLocale,
		"xx-YY":   DefaultLocale,
		"english": DefaultLocale,
	}
	for in, want := range cases {
		if got := ParseLocale(in); got != want {
			t.Errorf("ParseLocale(%q) = %q, want %q", in, got, want)
		}
	}
}
