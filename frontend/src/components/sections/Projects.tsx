import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { ProjectCover } from "@/components/ProjectCover";
import { ProjectIndex } from "@/components/sections/ProjectIndex";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { useProjects } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";
import { projectCover as cover } from "@/lib/projectCover";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/api";

/**
 * Proyectos en dos niveles: el principal a todo el ancho y el resto como un
 * índice editorial, donde la captura de cada proyecto sigue al cursor.
 */
export function Projects() {
  const { t } = useI18n();
  const { data: projects } = useProjects();
  const sorted = [...projects].sort((a, b) => a.display_order - b.display_order);
  const featured = sorted.filter((p) => p.featured);
  const lead = featured[0] ?? sorted[0];
  // Destacados primero y después el resto, en su orden.
  const others = [...sorted.filter((p) => p.featured), ...sorted.filter((p) => !p.featured)].filter(
    (p) => p !== lead,
  );

  return (
    <section
      id="projects"
      aria-label={t.projects.ariaLabel}
      className="relative scroll-mt-20 border-y border-line bg-surface/40"
    >
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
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

        {others.length > 0 && (
          <div className="mt-20">
            <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-muted">
              {t.projects.more.title}
            </h3>
            <ProjectIndex projects={others} />
          </div>
        )}
      </div>
    </section>
  );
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
