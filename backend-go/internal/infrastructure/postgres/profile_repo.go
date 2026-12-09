package postgres

import (
	"context"
	"errors"
	"fmt"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/portfolio/backend-go/internal/domain"
)

var queryProfile = `
SELECT id::text, full_name, ` + trText("", "headline") + `, ` + trText("", "bio") + `,
       COALESCE(photo_url, ''), COALESCE(cv_url, ''), COALESCE(github_url, ''),
       COALESCE(linkedin_url, ''), email, ` + trText("", "location") + `,
       ` + trText("", "philosophy") + `,
       created_at, updated_at
FROM profile
WHERE deleted_at IS NULL
ORDER BY created_at
LIMIT 1`

// ProfileRepo implements domain.ProfileRepository.
type ProfileRepo struct {
	pool *pgxpool.Pool
}

// NewProfileRepo builds the repository.
func NewProfileRepo(pool *pgxpool.Pool) *ProfileRepo {
	return &ProfileRepo{pool: pool}
}

// Get returns the singleton profile in locale or domain.ErrNotFound.
func (r *ProfileRepo) Get(ctx context.Context, locale domain.Locale) (*domain.Profile, error) {
	var p domain.Profile
	err := r.pool.QueryRow(ctx, queryProfile, locale).Scan(
		&p.ID, &p.FullName, &p.Headline, &p.Bio,
		&p.PhotoURL, &p.CVURL, &p.GithubURL,
		&p.LinkedinURL, &p.Email, &p.Location, &p.Philosophy,
		&p.CreatedAt, &p.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, domain.ErrNotFound
		}
		return nil, fmt.Errorf("querying profile: %w", err)
	}
	return &p, nil
}
