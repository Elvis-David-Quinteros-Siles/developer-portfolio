import { ArrowRight, ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { ProjectCover } from "@/components/ProjectCover";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { useProjects } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";
import { cn, showcaseImage } from "@/lib/utils";
import type { Project } from "@/types/api";

/**
 * Proyectos con jerarquía visual en tres niveles, para que el ojo sepa por
 * dónde empezar: el proyecto principal a todo el ancho, el resto de
 * destacados con portada y los demás como lista compacta sin imagen.
 */
export function Projects() {
  const { t } = useI18n();
  const { data: projects } = useProjects();
  const sorted = [...projects].sort((a, b) => a.display_order - b.display_order);
  const featured = sorted.filter((p) => p.featured);
  const [lead, ...highlights] = featured.length > 0 ? featured : sorted.slice(0, 1);
  const rest = sorted.filter((p) => p !== lead && !highlights.includes(p));

  return (
    <section
      id="projects"
      aria-label={t.projects.ariaLabel}
      className="relative scroll-mt-20 border-y border-line bg-surface/40"
    >
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
        <SectionHeading
          eyebrow={t.projects.heading.eyebrow}
          title={t.projects.heading.title}
          description={t.projects.heading.description}
        />

        {lead && (
          <Reveal>
            <LeadProject project={lead} />
          </Reveal>
        )}

        {highlights.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {highlights.map((project, i) => (
              <Reveal key={project.id} delay={(i % 3) * 0.06} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}

        {rest.length > 0 && (
          <div className="mt-20">
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.22em] text-muted">
              {t.projects.more.title}
            </h3>
            <ul
              aria-label={t.projects.more.ariaLabel}
              className="grid border-t border-line md:grid-cols-2 md:gap-x-10"
            >
              {rest.map((project) => (
                <li key={project.id} className="border-b border-line">
                  <CompactProject project={project} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function cover(project: Project) {
  return project.image_url || showcaseImage(project.slug);
}

function Stack({ items, max }: { items: string[]; max: number }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.slice(0, max).map((tech) => (
        <Badge key={tech}>{tech}</Badge>
      ))}
      {items.length > max && <Badge variant="accent">+{items.length - max}</Badge>}
    </div>
  );
}

const cardLink =
  "spotlight group block h-full overflow-hidden rounded-xl2 border border-line bg-surface transition-[border-color,box-shadow,transform] duration-300 hover:border-accent/40 hover:shadow-[0_30px_60px_-30px_rgb(var(--accent-rgb)/0.35)] motion-safe:hover:-translate-y-1";

function LeadProject({ project }: { project: Project }) {
  const { t, href } = useI18n();
  return (
    <a
      href={href(`/projects/${project.slug}`)}
      aria-label={t.projects.cardAriaLabel(project.title)}
      className={cn(cardLink, "grid lg:grid-cols-[1.25fr_1fr]")}
    >
      <ProjectCover
        title={project.title}
        imageUrl={cover(project)}
        className="rounded-none border-b lg:aspect-auto lg:h-full lg:min-h-[22rem] lg:border-b-0 lg:border-r"
      />
      <div className="flex flex-col p-7 sm:p-9">
        <Badge variant="accent" className="self-start">
          {t.projects.featured}
        </Badge>
        <h3 className="font-display mt-5 text-balance text-4xl leading-[1.05] text-ink sm:text-[2.75rem]">
          {project.title}
        </h3>
        <p className="mt-4 text-pretty leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-6">
          <Stack items={project.stack} max={7} />
        </div>
        <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-accent">
          {t.projects.viewCase}
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { t, href } = useI18n();
  return (
    <a
      href={href(`/projects/${project.slug}`)}
      aria-label={t.projects.cardAriaLabel(project.title)}
      className={cn(cardLink, "flex flex-col")}
    >
      <ProjectCover title={project.title} imageUrl={cover(project)} className="rounded-none" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="flex items-start justify-between gap-3 text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
          {project.title}
          <ArrowUpRight
            className="mt-1 size-4 shrink-0 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            aria-hidden="true"
          />
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-auto pt-5">
          <Stack items={project.stack} max={4} />
        </div>
      </div>
    </a>
  );
}

function CompactProject({ project }: { project: Project }) {
  const { t, href } = useI18n();
  return (
    <a
      href={href(`/projects/${project.slug}`)}
      aria-label={t.projects.cardAriaLabel(project.title)}
      className="group flex items-start gap-4 py-5 transition-colors"
    >
      <div className="min-w-0 flex-1">
        <h4 className="font-semibold text-ink transition-colors group-hover:text-accent">
          {project.title}
        </h4>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        <p className="mt-2 truncate font-mono text-[0.7rem] text-faint">
          {project.stack.slice(0, 4).join(" · ")}
        </p>
      </div>
      <ArrowUpRight
        className="mt-1 size-4 shrink-0 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        aria-hidden="true"
      />
    </a>
  );
}
