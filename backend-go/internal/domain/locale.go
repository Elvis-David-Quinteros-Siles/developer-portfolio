package domain

import "strings"

// Locale identifies the language content is served in (ISO 639-1 code).
// The default locale lives in the regular columns; the others in each
// table's `translations` JSONB column (docs/I18N-CONTENT.md).
type Locale string

// DefaultLocale is the language of the base columns.
const DefaultLocale Locale = "es"

// SupportedLocales lists every locale the API can serve. Adding a language
// only requires extending this list (no schema change).
var SupportedLocales = []Locale{DefaultLocale, "en"}

// ParseLocale normalizes a client value ("en", "EN", "en-US", "en_GB") to a
// supported Locale. Empty or unknown values fall back to DefaultLocale, so a
// bad ?lang= never breaks a read.
func ParseLocale(raw string) Locale {
	base, _, _ := strings.Cut(strings.ToLower(strings.TrimSpace(raw)), "-")
	base, _, _ = strings.Cut(base, "_")
	for _, l := range SupportedLocales {
		if string(l) == base {
			return l
		}
	}
	return DefaultLocale
}
