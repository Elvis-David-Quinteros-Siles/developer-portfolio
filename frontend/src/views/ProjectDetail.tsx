import {
  ArrowLeft,
  CircleAlert,
  ExternalLink,
  Github,
  Lightbulb,
  PlayCircle,
  Trophy,
  type LucideIcon,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { ProjectCover } from "@/components/ProjectCover";
import { Reveal } from "@/components/motion/Reveal";
import { SystemDiagram } from "@/components/sections/SystemDiagram";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useI18n } from "@/i18n/I18nProvider";
import type { Project } from "@/types/api";

function StoryCard({
  icon: Icon,
  title,
  text,
  tone,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  tone: "danger" | "accent" | "success";
}) {
  const tones = {
    danger: "border-danger/30 text-danger",
    accent: "border-accent/30 text-accent",
    success: "border-success/30 text-success",
  } as const;

  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="flex items-center gap-3">
          <span
            className={`flex size-9 items-center justify-center rounded-lg border bg-raised ${tones[tone]}`}
          >
            <Icon className="size-4.5" aria-hidden="true" />
          </span>
          <h2 className="font-semibold text-ink">{title}</h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
      </CardContent>
    </Card>
  );
}

/** El servidor resuelve el proyecto (API o fallback); undefined → 404. */
export default function ProjectDetail({ slug, project }: { slug: string; project?: Project }) {
  const { t, href } = useI18n();
  const m = t.projectDetail;

  if (!project) {
    return (
      <div className="mx-auto max-w-5xl px-4 pb-24 pt-40 text-center sm:px-6">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">{m.notFound.title}</h1>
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

  return (
    <article className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6">
      <Reveal>
        <a
          href={href("/#projects")}
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {m.back}
        </a>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {project.title}
            </h1>
            {project.featured && <Badge variant="accent2">{m.featured}</Badge>}
          </div>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">{project.summary}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.github_url && (
              <Button asChild variant="outline">
                <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                  <Github aria-hidden="true" />
                  {m.links.code}
                </a>
              </Button>
            )}
            {project.demo_url && (
              <Button asChild variant="outline">
                <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink aria-hidden="true" />
                  {m.links.demo}
                </a>
              </Button>
            )}
            {project.video_url && (
              <Button asChild variant="outline">
                <a href={project.video_url} target="_blank" rel="noopener noreferrer">
                  <PlayCircle aria-hidden="true" />
                  {m.links.video}
                </a>
              </Button>
            )}
          </div>
        </header>
      </Reveal>

      {/* Sin imagen real no hay portada: el placeholder de iniciales solo tiene sentido en las tarjetas. */}
      {project.image_url && (
        <Reveal className="mt-10">
          <div className="group overflow-hidden rounded-xl2 border border-line">
            <ProjectCover title={project.title} imageUrl={project.image_url} className="rounded-none border-b-0" />
          </div>
        </Reveal>
      )}

      <Reveal className="mt-12">
        {/* La descripción viene en Markdown desde la API (igual que los temas de arquitectura).
            react-markdown no interpreta HTML crudo: no abre un XSS aunque el contenido venga del admin. */}
        <div className="max-w-3xl space-y-4 leading-relaxed text-muted">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => <h2 className="pt-2 text-xl font-semibold text-ink">{children}</h2>,
              h2: ({ children }) => <h2 className="pt-2 text-xl font-semibold text-ink">{children}</h2>,
              h3: ({ children }) => <h3 className="pt-1 text-lg font-semibold text-ink">{children}</h3>,
              ul: ({ children }) => <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal space-y-1.5 pl-5 marker:text-accent">{children}</ol>,
              strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
              a: ({ children, href }) => (
                <a href={href} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4">
                  {children}
                </a>
              ),
              code: ({ children }) => (
                <code className="rounded bg-raised px-1 py-0.5 font-mono text-sm text-accent">{children}</code>
              ),
            }}
          >
            {project.description}
          </ReactMarkdown>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        <Reveal delay={0}>
          <StoryCard icon={CircleAlert} tone="danger" title={m.story.problem} text={project.problem} />
        </Reveal>
        <Reveal delay={0.08}>
          <StoryCard icon={Lightbulb} tone="accent" title={m.story.solution} text={project.solution} />
        </Reveal>
        <Reveal delay={0.16}>
          <StoryCard icon={Trophy} tone="success" title={m.story.outcome} text={project.outcome} />
        </Reveal>
      </div>

      {/* La sección solo aparece cuando hay un diagrama que mostrar. */}
      {(project.architecture_diagram_url || isThisPlatform) && (
        <Reveal className="mt-14">
          <h2 className="mb-5 text-xl font-semibold text-ink">{m.architecture}</h2>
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
        <Reveal className="mt-14">
          <h2 className="mb-5 text-xl font-semibold text-ink">{m.gallery}</h2>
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
    </article>
  );
}
