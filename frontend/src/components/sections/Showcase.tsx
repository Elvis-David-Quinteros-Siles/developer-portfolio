import { useMemo } from "react";

import { HeroParallax, type ParallaxItem } from "@/components/ui/hero-parallax";
import { useArchitectureTopics, useProjects, useSkillCategories } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";
import { markdownToPlain, showcaseImage } from "@/lib/utils";

/** Intercala varias listas (a1, b1, c1, a2, b2, …) hasta agotar todas. */
function interleave<T>(...lists: T[][]): T[] {
  const out: T[] = [];
  const max = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < max; i++) {
    for (const list of lists) {
      const v = list[i];
      if (v !== undefined) out.push(v);
    }
  }
  return out;
}

function ShowcaseHeader() {
  const { header } = useI18n().t.showcase;
  return (
    <div className="relative left-0 top-0 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-28">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {header.eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl md:text-7xl">
        {header.titleLead}
        <br />
        <span className="text-gradient">{header.titleHighlight}</span>
      </h2>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:mt-8 md:text-xl">
        {header.description}
      </p>
    </div>
  );
}

/**
 * Sección "showcase" con efecto parallax (Aceternity hero-parallax) que
 * cruza proyectos, arquitectura y stack. Va justo después del Hero para dar
 * un vistazo visual antes de las secciones detalladas.
 */
export function Showcase() {
  const { t, href } = useI18n();
  const { kinds, skillsDescription } = t.showcase;
  const { data: projects } = useProjects();
  const { data: topics } = useArchitectureTopics();
  const { data: skillCategories } = useSkillCategories();

  const items = useMemo<ParallaxItem[]>(() => {
    const projectItems: ParallaxItem[] = [...projects]
      .sort((a, b) => a.display_order - b.display_order)
      .map((p) => ({
        id: `project-${p.id}`,
        title: p.title,
        kind: kinds.project,
        href: href(`/projects/${p.slug}`),
        description: p.summary,
        tags: p.stack,
        thumbnail: p.image_url || showcaseImage(p.slug),
        tone: "accent",
      }));

    const topicItems: ParallaxItem[] = [...topics]
      .sort((a, b) => a.display_order - b.display_order)
      .map((topic) => ({
        id: `topic-${topic.id}`,
        title: topic.title,
        kind: kinds[topic.category],
        href: href("/#architecture"),
        description: markdownToPlain(topic.description),
        thumbnail: topic.diagram_url || showcaseImage(topic.slug),
        tone: "violet",
      }));

    const skillItems: ParallaxItem[] = [...skillCategories]
      .sort((a, b) => a.display_order - b.display_order)
      .map((c) => ({
        id: `skills-${c.id}`,
        title: c.name,
        kind: kinds.stack,
        href: href("/#skills"),
        description: skillsDescription(c.skills.length),
        tags: [...c.skills]
          .sort((a, b) => b.level - a.level)
          .slice(0, 4)
          .map((s) => s.name),
        thumbnail: showcaseImage(c.slug),
        tone: "success",
      }));

    return interleave(projectItems, topicItems, skillItems).slice(0, 15);
  }, [projects, topics, skillCategories, kinds, skillsDescription, href]);

  if (items.length < 6) return null;

  return (
    <section id="showcase" aria-label={t.showcase.ariaLabel}>
      <HeroParallax items={items} header={<ShowcaseHeader />} />
    </section>
  );
}
