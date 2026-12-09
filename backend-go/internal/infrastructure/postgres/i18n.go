package postgres

import "fmt"

// Translatable columns (docs/I18N-CONTENT.md): the requested locale is always
// bound as $1 and read from the row's `translations` JSONB, falling back to the
// base column (default locale) when the translation is missing or empty. For
// the default locale `translations -> 'es'` is NULL, so the base column wins.

// trText returns the SQL expression for a translatable text column. alias is
// the table alias ("" when the query has a single table).
func trText(alias, column string) string {
	p := prefix(alias)
	return fmt.Sprintf("COALESCE(NULLIF(%stranslations -> $1 ->> '%s', ''), COALESCE(%s%s, ''))",
		p, column, p, column)
}

// trJSON returns the SQL expression for a translatable JSON array column.
func trJSON(alias, column string) string {
	p := prefix(alias)
	return fmt.Sprintf("COALESCE(%stranslations -> $1 -> '%s', %s%s, '[]'::jsonb)",
		p, column, p, column)
}

func prefix(alias string) string {
	if alias == "" {
		return ""
	}
	return alias + "."
}
