import { ArrowLeft, ArrowRight, ArrowUp, Clock, Hash, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState, type MouseEvent, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PostCover } from "@/features/blog/PostCover";
import { useProfile } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/ui";
import type { Post } from "@/types/api";

interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
  /** Línea del Markdown (1-based): así cada h2/h3 renderizado encuentra su id. */
  line: number;
}

function slugify(text: string): string {
  return (
    text
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "seccion"
  );
}

/** Quita el formato inline de Markdown: lo que el lector ve en el titular. */
function plain(md: string): string {
  return md
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .trim();
}

/**
 * Titulares h2/h3 en orden de aparición, con ids únicos. Se ignoran los
 * bloques de código (un "## " dentro de un ``` no es un titular).
 */
function extractHeadings(markdown: string): Heading[] {
  const seen = new Map<string, number>();
  const out: Heading[] = [];
  let fenced = false;
  markdown.split("\n").forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    if (fenced) return;
    const [, hashes, raw] = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line) ?? [];
    if (!hashes || !raw) return;
    const text = plain(raw);
    const base = slugify(text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    out.push({
      id: n ? `${base}-${n + 1}` : base,
      text,
      level: hashes.length as 2 | 3,
      line: i + 1,
    });
  });
  return out;
}

/** Titular que se está leyendo: el último que cruzó el 30 % superior de la ventana. */
function useActiveHeading(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (ids.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);
  return active;
}

const PROSE =
  "prose dark:prose-invert max-w-none prose-headings:tracking-tight prose-h2:mt-14 prose-h2:font-display prose-h2:text-[2rem] prose-h2:font-normal prose-h2:leading-tight prose-h3:mt-10 prose-th:text-ink prose-td:text-muted prose-a:text-accent prose-blockquote:border-l-accent prose-blockquote:text-muted prose-strong:text-ink prose-code:rounded prose-code:bg-raised prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.85em] prose-code:text-accent prose-code:before:content-none prose-code:after:content-none prose-pre:border prose-pre:border-line prose-pre:bg-sunken";

/** El servidor resuelve el artículo (API o fallback); undefined → 404. */
export default function BlogPost({ slug, post }: { slug: string; post?: Post }) {
  const { t, href } = useI18n();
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

  return <Article post={post} />;
}

function Article({ post }: { post: Post }) {
  const { t, href } = useI18n();
  const m = t.blog;
  const headings = useMemo(() => extractHeadings(post.content), [post.content]);
  const copyLink = m.copyLink;

  const components = useMemo<Components>(() => {
    const byLine = new Map(headings.map((h) => [h.line, h]));
    const heading =
      (Tag: "h2" | "h3") =>
      ({ node, children }: { node?: { position?: { start: { line: number } } }; children?: ReactNode }) => {
        const h = node?.position && byLine.get(node.position.start.line);
        if (!h) return <Tag>{children}</Tag>;
        return (
          <Tag id={h.id} className="scroll-mt-28">
            {children}
            <a
              href={`#${h.id}`}
              aria-label={copyLink(h.text)}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(h.id);
                void navigator.clipboard?.writeText(`${location.origin}${location.pathname}#${h.id}`);
              }}
              className="heading-anchor ml-2 inline-flex align-middle text-faint no-underline hover:text-accent"
            >
              <Hash className="size-[0.6em]" aria-hidden="true" />
            </a>
          </Tag>
        );
      };
    return { h2: heading("h2"), h3: heading("h3") };
  }, [headings, copyLink]);

  const hasToc = headings.length > 1;

  return (
    <article className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6">
      <Reveal>
        <a
          href={href("/blog")}
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {m.back}
        </a>

        <header className="mt-6 max-w-4xl">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="accent">
                #{tag}
              </Badge>
            ))}
          </div>
          <h1 className="mt-4 text-balance font-display text-[2.4rem] leading-[1.04] text-ink sm:text-[3.6rem]">
            {post.title}
          </h1>
          <p className="mt-5 max-w-3xl text-pretty text-lg leading-relaxed text-muted">
            {post.excerpt}
          </p>
          <Byline post={post} />
        </header>

        <div className="mt-10 overflow-hidden rounded-xl2 border border-line">
          {post.coverUrl ? (
            <img
              src={post.coverUrl}
              alt=""
              decoding="async"
              className="aspect-[21/9] w-full object-cover"
            />
          ) : (
            <PostCover post={post} size="lg" panorama className="aspect-[21/9] w-full sm:aspect-[3/1]" />
          )}
        </div>
      </Reveal>

      <div className="mt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
        <div className="min-w-0 max-w-3xl">
          {hasToc && (
            <details className="group mb-10 rounded-xl border border-line bg-surface/60 p-4 lg:hidden">
              <summary className="cursor-pointer list-none font-mono text-xs uppercase tracking-[0.2em] text-muted marker:hidden">
                {m.toc} · {headings.length}
              </summary>
              <div className="mt-4">
                <Toc headings={headings} />
              </div>
            </details>
          )}

          <div className={PROSE}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
              {post.content}
            </ReactMarkdown>
          </div>

          <EndCard />
        </div>

        {hasToc && (
          <aside className="hidden lg:block" aria-label={m.toc}>
            <nav className="sticky top-28">
              <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-faint">
                {m.toc}
              </p>
              <Toc headings={headings} />
              <button
                type="button"
                onClick={() => scrollToSection("top", { updateHash: false })}
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-faint transition-colors hover:text-accent"
              >
                <ArrowUp className="size-3.5" aria-hidden="true" />
                {t.layout.footer.backToTop}
              </button>
            </nav>
          </aside>
        )}
      </div>
    </article>
  );
}

/** Autor, fecha y tiempo de lectura bajo el titular. */
function Byline({ post: p }: { post: Post }) {
  const { t, format } = useI18n();
  const m = t.blog;
  const { data: profile } = useProfile();
  const [failed, setFailed] = useState(false);
  return (
    <div className="mt-7 flex items-center gap-3">
      {profile.photo_url && !failed && (
        <img
          src={profile.photo_url}
          alt=""
          width={40}
          height={40}
          onError={() => setFailed(true)}
          className="size-10 rounded-full border border-line object-cover"
        />
      )}
      <div className="text-sm">
        <p className="font-medium text-ink">{profile.full_name}</p>
        <p className="flex items-center gap-2 font-mono text-xs text-faint">
          <time dateTime={p.publishedAt}>{format.date(p.publishedAt)}</time>
          <span aria-hidden="true">·</span>
          <Clock className="size-3" aria-hidden="true" />
          {m.readingTime(p.readingMinutes)}
        </p>
      </div>
    </div>
  );
}

/** Índice del artículo con la sección que se está leyendo marcada. */
function Toc({ headings }: { headings: Heading[] }) {
  const ids = useMemo(() => headings.map((h) => h.id), [headings]);
  const active = useActiveHeading(ids);
  const jump = (e: MouseEvent, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };
  return (
    <ol className="space-y-1 text-sm">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            onClick={(e) => jump(e, h.id)}
            aria-current={active === h.id ? "true" : undefined}
            className={cn(
              "toc-link block border-l border-line py-1.5 text-muted transition-colors hover:text-ink",
              h.level === 3 ? "pl-6 text-[0.8rem]" : "pl-4",
              "leading-snug",
            )}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Cierre del artículo: quién lo escribió y qué hacer a continuación. */
function EndCard() {
  const { t, href } = useI18n();
  const m = t.blog;
  const { data: profile } = useProfile();
  const openAssistant = useUiStore((s) => s.openAssistant);
  const [failed, setFailed] = useState(false);

  return (
    <aside className="relative mt-16 overflow-hidden rounded-xl2 border border-line bg-surface/70 p-7 sm:p-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-accent/15 blur-3xl"
      />
      <div className="relative flex items-center gap-4">
        {profile.photo_url && !failed && (
          <img
            src={profile.photo_url}
            alt=""
            width={56}
            height={56}
            loading="lazy"
            onError={() => setFailed(true)}
            className="size-14 rounded-full border border-accent/40 object-cover"
          />
        )}
        <div>
          <p className="font-display text-2xl leading-tight text-ink">{profile.full_name}</p>
          <p className="text-sm text-muted">{m.authorRole}</p>
        </div>
      </div>
      <p className="relative mt-6 font-display text-[1.75rem] leading-tight text-ink">{m.endTitle}</p>
      <p className="relative mt-2 max-w-xl text-pretty text-muted">{m.endBody}</p>
      <div className="relative mt-6 flex flex-wrap gap-3">
        <Button asChild>
          <a href={href("/#contact")}>
            {m.endCta}
            <ArrowRight aria-hidden="true" />
          </a>
        </Button>
        <Button variant="outline" onClick={() => openAssistant("question")}>
          <Sparkles aria-hidden="true" />
          {m.endAsk}
        </Button>
      </div>
    </aside>
  );
}
