import { ArrowUpRight, Clock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { PostCover } from "@/features/blog/PostCover";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import type { PostSummary } from "@/types/api";

/**
 * Tarjeta de artículo. "featured" es la variante horizontal grande (el último
 * artículo del blog y de la portada); sin imagen propia usa la portada
 * generativa, nunca un hueco vacío.
 */
export function PostCard({
  post,
  featured = false,
  label,
}: {
  post: PostSummary;
  featured?: boolean;
  /** Etiqueta sobre las tags, p. ej. "Último artículo". */
  label?: string;
}) {
  const { t, href, format } = useI18n();

  const cover = post.coverUrl ? (
    <img
      src={post.coverUrl}
      alt=""
      loading="lazy"
      decoding="async"
      className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
    />
  ) : (
    <PostCover
      post={post}
      size={featured ? "lg" : "md"}
      className="size-full transition-transform duration-700 group-hover:scale-[1.03]"
    />
  );

  return (
    <a
      href={href(`/blog/${post.slug}`)}
      className={cn(
        "group relative grid h-full overflow-hidden rounded-xl2 border border-line bg-surface/60 transition-[border-color,box-shadow,transform] duration-300",
        "hover:border-accent/40 hover:shadow-[0_24px_60px_-30px_rgb(var(--accent-rgb)/0.55)] motion-safe:hover:-translate-y-0.5",
        featured && "md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]",
      )}
      aria-label={t.blog.readArticle(post.title)}
    >
      <div
        className={cn(
          "overflow-hidden border-line",
          featured ? "aspect-[2/1] border-b md:aspect-auto md:min-h-80 md:border-b-0 md:border-r" : "aspect-[2/1] border-b",
        )}
      >
        {cover}
      </div>

      <div className={cn("flex flex-col", featured ? "p-7 sm:p-9" : "p-6")}>
        {label && (
          <p className="mb-3 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-accent">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent2 shadow-[0_0_8px_var(--color-accent2)]" />
            {label}
          </p>
        )}
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="accent">
              #{tag}
            </Badge>
          ))}
        </div>
        <h2
          className={cn(
            "mt-4 text-balance font-display text-ink transition-colors group-hover:text-accent",
            featured ? "text-[2rem] sm:text-[2.6rem]" : "text-[1.65rem]",
            // Después del tamaño: tailwind-merge descarta un leading anterior a un text-*
            "leading-[1.06]",
          )}
        >
          {post.title}
        </h2>
        <p
          className={cn(
            "mt-3 flex-1 text-pretty text-muted",
            featured ? "text-base" : "text-sm",
            "leading-relaxed",
          )}
        >
          {post.excerpt}
        </p>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
          <p className="flex items-center gap-2 font-mono text-xs text-faint">
            <time dateTime={post.publishedAt}>{format.date(post.publishedAt)}</time>
            <span aria-hidden="true">·</span>
            <Clock className="size-3" aria-hidden="true" />
            {t.blog.readingTime(post.readingMinutes)}
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            <span className={cn(!featured && "sr-only sm:not-sr-only")}>{t.blog.read}</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </a>
  );
}
