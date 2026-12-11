import { ArrowLeft, Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";
import type { Post } from "@/types/api";

/** El servidor resuelve el artículo (API o fallback); undefined → 404. */
export default function BlogPost({ slug, post }: { slug: string; post?: Post }) {
  const { t, href, format } = useI18n();
  const m = t.blog;

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-40 text-center sm:px-6">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-2 font-display text-4xl text-ink">{m.notFound.title}</h1>
        <p className="mt-3 text-muted">{m.notFound.body(slug)}</p>
        <Button asChild variant="outline" className="mt-8">
          <a href={href("/blog")}>
            <ArrowLeft aria-hidden="true" />
            {m.notFound.back}
          </a>
        </Button>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6">
      <Reveal>
        <a
          href={href("/blog")}
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {m.back}
        </a>

        <header className="mt-6">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="accent">
                #{tag}
              </Badge>
            ))}
          </div>
          <h1 className="mt-4 text-balance font-display text-[2.4rem] leading-[1.05] text-ink sm:text-[3.4rem]">
            {post.title}
          </h1>
          <p className="mt-4 flex items-center gap-2 font-mono text-xs text-faint">
            <time dateTime={post.publishedAt}>{format.date(post.publishedAt)}</time>
            <span aria-hidden="true">·</span>
            <Clock className="size-3" aria-hidden="true" />
            {m.readingTime(post.readingMinutes)}
          </p>
        </header>

        {post.coverUrl && (
          <img
            src={post.coverUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className="mt-8 w-full rounded-xl2 border border-line object-cover"
          />
        )}

        <div className="prose dark:prose-invert mt-10 max-w-none prose-headings:tracking-tight prose-h2:mt-12 prose-h2:font-display prose-h2:text-[2rem] prose-h2:font-normal prose-h2:leading-tight prose-th:text-ink prose-td:text-muted prose-a:text-accent prose-blockquote:border-l-accent prose-blockquote:text-muted prose-strong:text-ink prose-code:rounded prose-code:bg-raised prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.85em] prose-code:text-accent prose-code:before:content-none prose-code:after:content-none prose-pre:border prose-pre:border-line prose-pre:bg-sunken">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>
      </Reveal>
    </article>
  );
}
