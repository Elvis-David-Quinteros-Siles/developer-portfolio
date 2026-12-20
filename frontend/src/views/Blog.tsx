import { useMemo, useState } from "react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getFallbackContent } from "@/content";
import { PostCard } from "@/features/blog/PostCard";
import { fetchPosts } from "@/features/blog/graphql";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import type { BlogInitial } from "@/lib/server-data";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 9;
/** Ruta relativa: nginx → gateway → graphql-api. */
const GRAPHQL_ENDPOINT = "/graphql";

/**
 * La primera página llega renderizada desde el servidor (initial); filtrar por
 * tag y «cargar más» piden el resto al GraphQL desde el navegador.
 */
export default function Blog({ initial }: { initial: BlogInitial }) {
  const m = useI18n().t.blog;
  const [tag, setTag] = useState<string | null>(null);
  const [page, setPage] = useState(initial);
  const [loading, setLoading] = useState(false);

  const { posts, hasNextPage, endCursor } = page;
  const lead = tag === null ? posts[0] : undefined;
  const grid = lead ? posts.slice(1) : posts;

  // Los tags salen del listado completo inicial: filtrar no debe esconder los demás
  const allTags = useMemo(
    () => [...new Set(initial.posts.flatMap((p) => p.tags))].sort(),
    [initial.posts],
  );

  const load = async (nextTag: string | null, after: string | null) => {
    setLoading(true);
    try {
      const conn = await fetchPosts(GRAPHQL_ENDPOINT, { first: PAGE_SIZE, after, tag: nextTag });
      const nodes = conn.edges.map((e) => e.node);
      setPage((prev) => ({
        posts: after ? [...prev.posts, ...nodes] : nodes,
        hasNextPage: conn.pageInfo.hasNextPage,
        endCursor: conn.pageInfo.endCursor,
        usingFallback: false,
      }));
    } catch {
      // Los artículos aún no están traducidos: se sirven en su idioma original
      const source = initial.usingFallback
        ? initial.posts
        : getFallbackContent(DEFAULT_LOCALE).posts;
      setPage({
        posts: nextTag ? source.filter((p) => p.tags.includes(nextTag)) : source,
        hasNextPage: false,
        endCursor: null,
        usingFallback: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const selectTag = (next: string | null) => {
    setTag(next);
    if (next === null) {
      setPage(initial);
      return;
    }
    void load(next, null);
  };

  const loadMore = () => {
    if (endCursor) void load(tag, endCursor);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6">
      <SectionHeading
        eyebrow={m.eyebrow}
        title={m.title}
        description={m.description}
      />

      <Reveal className="mb-10 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => selectTag(null)}
          aria-pressed={tag === null}
          className={cn(
            "rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
            tag === null
              ? "border-accent/40 bg-accent/10 text-accent"
              : "border-line text-muted hover:text-ink",
          )}
        >
          {m.allTags}
        </button>
        {allTags.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => selectTag(t === tag ? null : t)}
            aria-pressed={tag === t}
            className={cn(
              "rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
              tag === t
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-line text-muted hover:text-ink",
            )}
          >
            #{t}
          </button>
        ))}
      </Reveal>

      {loading && posts.length === 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} className="h-80" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <p className="rounded-xl2 border border-dashed border-line p-10 text-center font-mono text-sm text-faint">
          {m.empty(tag)}
        </p>
      ) : (
        <>
          {/* Sin filtro, el artículo más reciente abre en grande */}
          {lead && (
            <Reveal className="mb-6">
              <PostCard post={lead} featured label={m.latest} />
            </Reveal>
          )}
          {grid.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {grid.map((post, i) => (
                <Reveal key={post.id} delay={Math.min((i % 3) * 0.07, 0.2)}>
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          )}

          {hasNextPage && (
            <div className="mt-12 text-center">
              <Button variant="outline" onClick={loadMore} disabled={loading}>
                {loading ? m.loading : m.loadMore}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
