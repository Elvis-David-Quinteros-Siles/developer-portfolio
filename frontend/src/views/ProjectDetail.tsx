import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CircleAlert,
  Download,
  ExternalLink,
  Github,
  Lightbulb,
  PlayCircle,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { ProjectCover } from "@/components/ProjectCover";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { SystemDiagram } from "@/components/sections/SystemDiagram";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/api";

/** Lo mínimo del siguiente proyecto para la tarjeta del final (lo resuelve el servidor). */
export type NextProject = Pick<Project, "slug" | "title" | "summary" | "image_url">;

/** "MLOps y LLMOps" → "mlops-y-llmops" (sin tildes): id estable para el índice. */
/** Los enlaces externos abren pestaña nueva; los anclajes (#video) no. */
function linkTarget(url: string) {
  return url.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" };
}

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Texto plano de los hijos que entrega react-markdown (cadenas, <code>, <strong>...). */
function textOf(children: ReactNode): string {
  return Children.toArray(children)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: ReactNode }>(child)) return textOf(child.props.children);
      return "";
    })
    .join("");
}

/** Títulos de nivel 1–2 del Markdown: son los que se pintan como h2 y entran en el índice. */
function extractHeadings(md: string): { id: string; text: string }[] {
  return [...md.matchAll(/^#{1,2}\s+(.+?)\s*#*\s*$/gm)].map(([, raw]) => {
    const text = raw!.replace(/[*_`]/g, "").trim();
    return { id: slugify(text), text };
  });
}

const PROSE: Components = {
  h1: ({ children }) => (
    <h2 id={slugify(textOf(children))} className="scroll-mt-28 pt-6 font-display text-3xl leading-tight text-ink sm:text-[2.1rem]">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2 id={slugify(textOf(children))} className="scroll-mt-28 pt-6 font-display text-3xl leading-tight text-ink sm:text-[2.1rem]">
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="pt-2 text-lg font-semibold text-ink">{children}</h3>,
  ul: ({ children }) => <ul className="list-disc space-y-2 pl-5 marker:text-accent">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal space-y-2 pl-5 marker:text-accent">{children}</ol>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  a: ({ children, href }) => (
    <a href={href} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4 hover:text-accent2">
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="rounded bg-raised px-1.5 py-0.5 font-mono text-[0.85em] text-accent">{children}</code>
  ),
};

const STORY_TONES = {
  danger: { icon: "border-danger/30 text-danger", bar: "from-danger/80" },
  accent: { icon: "border-accent/30 text-accent", bar: "from-accent" },
  success: { icon: "border-success/30 text-success", bar: "from-success" },
} as const;

function StoryCard({
  icon: Icon,
  title,
  text,
  tone,
  emphasis = false,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  tone: keyof typeof STORY_TONES;
  emphasis?: boolean;
}) {
  const t = STORY_TONES[tone];
  return (
    <div
      className={cn(
        "spotlight relative h-full overflow-hidden rounded-xl2 border bg-surface/70 p-6",
        emphasis ? "border-success/30 bg-success/[0.04]" : "border-line",
      )}
    >
      <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent", t.bar)} />
      <div className="flex items-center gap-3">
        <span className={cn("flex size-9 items-center justify-center rounded-lg border bg-raised", t.icon)}>
          <Icon className="size-4.5" aria-hidden="true" />
        </span>
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{title}</h2>
      </div>
      <p className={cn("mt-4 text-pretty leading-relaxed", emphasis ? "text-ink/90" : "text-muted")}>{text}</p>
    </div>
  );
}

/** El servidor resuelve el proyecto (API o fallback); undefined → 404. */
export default function ProjectDetail({
  slug,
  project,
  next,
}: {
  slug: string;
  project?: Project;
  next?: NextProject;
}) {
  const { t, href } = useI18n();
  const m = t.projectDetail;

  if (!project) {
    return (
      <div className="mx-auto max-w-5xl px-4 pb-24 pt-40 text-center sm:px-6">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">{m.notFound.title}</h1>
        <p className="mt-3 text-muted">{m.notFound.body(slug)}</p>
        <Button asChild variant="outline" className="mt-8">
          <a href={href("/#projects")}>
            <ArrowLeft aria-hidden="true" />
            {m.notFound.back}
          </a>
        </Button>
      </div>
    );
  }

  const gallery = [...(project.images ?? [])].sort((a, b) => a.display_order - b.display_order);
  const isThisPlatform = project.slug === "portfolio-microservices";
  const headings = extractHeadings(project.description);
  const hasStory = Boolean(project.problem || project.solution || project.outcome);
  // Una app de Android no se abre: se descarga.
  const isAndroidApp = Boolean(project.demo_url && /\.apk$/i.test(project.demo_url));
  const hasPlayableVideo = Boolean(project.video_url && /\.(mp4|webm)$/i.test(project.video_url));

  const links = [
    project.demo_url && {
      url: project.demo_url,
      label: isAndroidApp ? m.links.apk : m.links.demo,
      icon: isAndroidApp ? Download : ExternalLink,
    },
    project.github_url && { url: project.github_url, label: m.links.code, icon: Github },
    // Un video propio ya se ve en la página: el botón lleva al reproductor.
    project.video_url && { url: hasPlayableVideo ? "#video" : project.video_url, label: m.links.video, icon: PlayCircle },
  ].filter((l): l is { url: string; label: string; icon: LucideIcon } => Boolean(l));

  return (
    <article className="relative">
      {/* Cabecera editorial, con la misma voz visual que la portada */}
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="bg-blueprint absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div aria-hidden="true" className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 lg:pb-16 lg:pt-32">
          <Reveal>
            <a
              href={href("/#projects")}
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {m.back}
            </a>

            <p className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-muted">
              <span className="text-accent">{m.caseStudy}</span>
              <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
              {project.featured && <Badge variant="accent2">{m.featured}</Badge>}
            </p>
            <h1 className="mt-5 max-w-4xl text-balance font-display text-[2.5rem] leading-[1.02] text-ink sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted">{project.summary}</p>

            {links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {links.map((l, i) =>
                  i === 0 ? (
                    <Magnetic key={l.url}>
                      <Button asChild size="lg">
                        <a href={l.url} {...linkTarget(l.url)}>
                          <l.icon aria-hidden="true" />
                          {l.label}
                        </a>
                      </Button>
                    </Magnetic>
                  ) : (
                    <Button key={l.url} asChild variant="outline" size="lg">
                      <a href={l.url} {...linkTarget(l.url)}>
                        <l.icon aria-hidden="true" />
                        {l.label}
                      </a>
                    </Button>
                  ),
                )}
              </div>
            )}
          </Reveal>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        {/* Resumen ejecutivo primero: problema → solución → resultado */}
        {hasStory && (
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <Reveal delay={0}>
              <StoryCard icon={CircleAlert} tone="danger" title={m.story.problem} text={project.problem} />
            </Reveal>
            <Reveal delay={0.08}>
              <StoryCard icon={Lightbulb} tone="accent" title={m.story.solution} text={project.solution} />
            </Reveal>
            <Reveal delay={0.16}>
              <StoryCard icon={Trophy} tone="success" title={m.story.outcome} text={project.outcome} emphasis />
            </Reveal>
          </div>
        )}

        {/* Video propio (mp4/webm): se reproduce aquí, en lugar de la portada. */}
        {hasPlayableVideo ? (
          <Reveal className="mt-12">
            <figure
              id="video"
              className="flex justify-center overflow-hidden rounded-xl2 border border-line bg-black shadow-[0_40px_80px_-40px_rgb(var(--accent-rgb)/0.35)]"
            >
              {/* Sin alto ni proporción fijos: sirve igual para videos verticales (celular) y horizontales. */}
              <video
                controls
                playsInline
                preload="metadata"
                aria-label={m.videoLabel(project.title)}
                className="block max-h-[80vh] w-auto max-w-full"
              >
                {/* #t=0.1: el navegador pinta el primer fotograma como portada. */}
                <source src={`${project.video_url}#t=0.1`} type={project.video_url!.endsWith(".webm") ? "video/webm" : "video/mp4"} />
              </video>
            </figure>
          </Reveal>
        ) : /* Sin imagen real no hay portada: el placeholder de iniciales solo tiene sentido en las tarjetas. */
        project.image_url && (
          <Reveal className="mt-12">
            <div className="group overflow-hidden rounded-xl2 border border-line shadow-[0_40px_80px_-40px_rgb(var(--accent-rgb)/0.35)]">
              <ProjectCover title={project.title} imageUrl={project.image_url} className="rounded-none border-b-0" />
            </div>
          </Reveal>
        )}

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
          <div className="min-w-0">
            <Reveal>
              {/* Markdown de la API. react-markdown no interpreta HTML crudo: sin XSS aunque venga del admin. */}
              <div className="max-w-3xl space-y-5 text-[1.05rem] leading-relaxed text-muted">
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={PROSE}>
                  {project.description}
                </ReactMarkdown>
              </div>
            </Reveal>

            {/* La sección solo aparece cuando hay un diagrama que mostrar. */}
            {(project.architecture_diagram_url || isThisPlatform) && (
              <Reveal className="mt-16">
                <h2 className="mb-6 font-display text-3xl text-ink">{m.architecture}</h2>
                {project.architecture_diagram_url ? (
                  <figure className="overflow-hidden rounded-xl2 border border-line bg-surface/60">
                    <img
                      src={project.architecture_diagram_url}
                      alt={m.architectureAlt(project.title)}
                      loading="lazy"
                      decoding="async"
                      className="w-full"
                    />
                  </figure>
                ) : (
                  <SystemDiagram />
                )}
              </Reveal>
            )}

            {gallery.length > 0 && (
              <Reveal className="mt-16">
                <h2 className="mb-6 font-display text-3xl text-ink">{m.gallery}</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {gallery.map((image) => (
                    <figure key={image.id} className="overflow-hidden rounded-xl2 border border-line">
                      <img
                        src={image.url}
                        alt={image.caption || m.screenshotAlt(project.title)}
                        loading="lazy"
                        decoding="async"
                        className="aspect-video w-full object-cover"
                      />
                      {image.caption && (
                        <figcaption className="border-t border-line bg-surface/60 px-4 py-2 text-xs text-muted">
                          {image.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          {/* Lateral: índice (solo escritorio), stack y enlaces */}
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            {headings.length > 1 && (
              <nav aria-label={m.toc} className="hidden lg:block">
                <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint">{m.toc}</p>
                <ul className="space-y-1 border-l border-line">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-ink"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div>
              <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint">{m.stack}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </div>
            {links.length > 0 && (
              <div>
                <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint">{m.links_title}</p>
                <ul className="space-y-1.5">
                  {links.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        {...linkTarget(l.url)}
                        className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                      >
                        <l.icon className="size-4 text-accent" aria-hidden="true" />
                        {l.label}
                        <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* Final: nunca un callejón sin salida */}
        <div className="mt-24 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          {next && (
            <Reveal className="h-full">
              <a
                href={href(`/projects/${next.slug}`)}
                className="spotlight group flex h-full flex-col justify-between gap-8 overflow-hidden rounded-xl2 border border-line bg-surface/70 p-7 transition-colors hover:border-accent/40 sm:p-8"
              >
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {m.next}
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </p>
                <div>
                  <p className="font-display text-3xl leading-tight text-ink text-balance transition-colors group-hover:text-transparent group-hover:[background:linear-gradient(100deg,var(--color-violet),var(--color-accent2))_text] sm:text-4xl">
                    {next.title}
                  </p>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{next.summary}</p>
                </div>
              </a>
            </Reveal>
          )}
          <Reveal className={cn("h-full", !next && "lg:col-span-2")} delay={0.08}>
            <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl2 border border-accent/25 bg-gradient-to-br from-accent/10 via-surface/70 to-accent2/5 p-7 sm:p-8">
              <div>
                <p className="font-display text-3xl leading-tight text-ink text-balance">{m.cta.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{m.cta.text}</p>
              </div>
              <Magnetic className="self-start">
                <Button asChild size="lg">
                  <a href={href("/#contact")}>
                    {m.cta.button}
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
