package postgres

import "testing"

func TestTrText(t *testing.T) {
	want := "COALESCE(NULLIF(translations -> $1 ->> 'title', ''), COALESCE(title, ''))"
	if got := trText("", "title"); got != want {
		t.Errorf("trText = %s\nwant      %s", got, want)
	}
	wantAliased := "COALESCE(NULLIF(s.translations -> $1 ->> 'name', ''), COALESCE(s.name, ''))"
	if got := trText("s", "name"); got != wantAliased {
		t.Errorf("trText aliased = %s\nwant             %s", got, wantAliased)
	}
}

func TestTrJSON(t *testing.T) {
	want := "COALESCE(translations -> $1 -> 'achievements', achievements, '[]'::jsonb)"
	if got := trJSON("", "achievements"); got != want {
		t.Errorf("trJSON = %s\nwant      %s", got, want)
	}
}
