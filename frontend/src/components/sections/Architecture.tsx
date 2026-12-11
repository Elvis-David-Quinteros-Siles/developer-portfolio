import * as TabsPrimitive from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import {
  Activity,
  Boxes,
  Container,
  GitBranch,
  Hexagon,
  Layers,
  Radio,
  Shapes,
  Ship,
  SplitSquareHorizontal,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown, { type Components } from "react-markdown";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { ParallaxGlow } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Terminal } from "@/components/sections/Terminal";
import { useArchitectureTopics } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import type { ArchitectureTopic } from "@/types/api";

const TOPIC_ICONS: Record<string, LucideIcon> = {
  "clean-architecture": Layers,
  ddd: Shapes,
  hexagonal: Hexagon,
  cqrs: SplitSquareHorizontal,
  "event-driven": Radio,
  microservices: Boxes,
  docker: Container,
  kubernetes: Ship,
  cicd: GitBranch,
  observability: Activity,
};

const CATEGORY_ORDER = ["patterns", "infra", "observability"] as const;

const MD: Components = {
  h1: ({ children }) => <p className="font-medium text-ink">{children}</p>,
  h2: ({ children }) => <p className="font-medium text-ink">{children}</p>,
  h3: ({ children }) => <p className="font-medium text-ink">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  code: ({ children }) => (
    <code className="rounded bg-raised px-1.5 py-0.5 font-mono text-[0.8em] text-accent">{children}</code>
  ),
};

/**
 * La descripción llega en Markdown desde la API con la forma
 * "## Subtítulo\n\nCuerpo\n\n**En este portfolio**: aplicación concreta".
 * Se separa en tres partes para darle a cada una su jerarquía; si el texto no
 * sigue ese formato, todo va al cuerpo y se renderiza tal cual.
 */
function splitDescription(md: string) {
  let rest = md.trim();
  let subtitle: string | undefined;
  const heading = /^#{1,3}\s+(.+)\n+/.exec(rest);
  if (heading) {
    subtitle = heading[1]!.trim();
    rest = rest.slice(heading[0].length);
  }
  let practice: { label: string; text: string } | undefined;
  const callout = /\n\n\*\*([^*]+)\*\*\s*:\s*([\s\S]+)$/.exec(rest);
  if (callout) {
    const text = callout[2]!.trim();
    practice = { label: callout[1]!.trim(), text: text.charAt(0).toUpperCase() + text.slice(1) };
    rest = rest.slice(0, callout.index);
  }
  return { subtitle, body: rest.trim(), practice };
}

function TopicPanel({
  topic,
  index,
  total,
  category,
  fallbackLabel,
}: {
  topic: ArchitectureTopic;
  index: number;
  total: number;
  category: string;
  fallbackLabel: string;
}) {
  const Icon = TOPIC_ICONS[topic.slug] ?? Layers;
  const { subtitle, body, practice } = splitDescription(topic.description);

  return (
    <article className="spotlight relative h-full overflow-hidden rounded-xl2 border border-line bg-surface/70 p-6 sm:p-8">
      {/* Ícono gigante de fondo: da identidad a cada patrón sin añadir ruido */}
      <Icon
        aria-hidden="true"
        strokeWidth={0.75}
        className="pointer-events-none absolute -right-10 -top-10 size-56 text-accent/[0.07]"
      />
      <div className="relative flex items-center justify-between gap-4">
        <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-accent2/20 text-accent ring-1 ring-accent/30">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
          <span className="text-accent2">{category}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
      </div>

      <h3 className="relative mt-6 font-display text-3xl leading-tight text-ink text-balance sm:text-4xl">
        {topic.title}
      </h3>
      {subtitle && <p className="relative mt-2 text-base font-medium text-accent">{subtitle}</p>}

      {body && (
        <div className="relative mt-5 max-w-2xl space-y-3 text-[0.95rem] leading-relaxed text-muted sm:text-base">
          <ReactMarkdown components={MD}>{body}</ReactMarkdown>
        </div>
      )}

      {practice && (
        <div className="relative mt-7 rounded-xl border border-accent/25 bg-accent/[0.06] p-5">
          <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            {practice.label || fallbackLabel}
          </p>
          <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink/85 sm:text-[0.95rem]">
            <ReactMarkdown components={MD}>{practice.text}</ReactMarkdown>
          </div>
        </div>
      )}
    </article>
  );
}

export function Architecture() {
  const { architecture } = useI18n().t;
  const { data: topics } = useArchitectureTopics();
  const sorted = [...topics].sort(
    (a, b) =>
      CATEGORY_ORDER.indexOf(a.category as (typeof CATEGORY_ORDER)[number]) -
        CATEGORY_ORDER.indexOf(b.category as (typeof CATEGORY_ORDER)[number]) ||
      a.display_order - b.display_order,
  );
  const categories = CATEGORY_ORDER.filter((cat) => sorted.some((t) => t.category === cat));
  const categoryLabel = (cat: string) =>
    architecture.categories[cat as keyof typeof architecture.categories] ?? cat;

  const [active, setActive] = useState<string | undefined>(undefined);
  const current = active && sorted.some((t) => t.slug === active) ? active : sorted[0]?.slug;
  const listRef = useRef<HTMLDivElement>(null);

  // En móvil la lista es un carrusel horizontal: centra la pestaña activa.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>(`[data-topic="${current}"]`);
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [current]);

  return (
    <section
      id="architecture"
      aria-label={architecture.ariaLabel}
      className="relative scroll-mt-20 overflow-hidden"
    >
      <ParallaxGlow tone="accent2" className="-right-56 top-1/3" speed={0.3} />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow={architecture.heading.eyebrow}
          title={architecture.heading.title}
          description={architecture.heading.description}
        />

        {current && (
          <Reveal>
            <TabsPrimitive.Root
              value={current}
              onValueChange={setActive}
              orientation="vertical"
              className="grid gap-4 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-6"
            >
              <TabsPrimitive.List
                ref={listRef}
                aria-label={architecture.listAriaLabel}
                className="no-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto px-4 [mask-image:linear-gradient(to_right,black_85%,transparent)] sm:mx-0 sm:px-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:[mask-image:none]"
              >
                {categories.map((cat, ci) => (
                  <div key={cat} className="contents">
                    <p
                      aria-hidden="true"
                      className={cn(
                        "hidden px-3 pb-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-faint lg:block",
                        ci > 0 && "mt-5 border-t border-line pt-5",
                      )}
                    >
                      {categoryLabel(cat)}
                    </p>
                    {sorted
                      .filter((t) => t.category === cat)
                      .map((topic) => {
                        const Icon = TOPIC_ICONS[topic.slug] ?? Layers;
                        const isActive = topic.slug === current;
                        return (
                          <TabsPrimitive.Trigger
                            key={topic.slug}
                            value={topic.slug}
                            data-topic={topic.slug}
                            className={cn(
                              "group relative flex shrink-0 snap-start items-center gap-3 rounded-xl border border-line bg-surface/60 px-3.5 py-2.5 text-left text-sm transition-colors duration-200",
                              "hover:border-line-strong hover:bg-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                              "lg:border-transparent lg:bg-transparent lg:py-3",
                              "data-[state=active]:border-accent/40 data-[state=active]:bg-raised lg:data-[state=active]:border-transparent lg:data-[state=active]:bg-transparent",
                            )}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="arch-active"
                                aria-hidden="true"
                                className="absolute inset-0 hidden rounded-xl border border-line-strong bg-raised shadow-[0_10px_30px_-18px_rgb(var(--accent-rgb)/0.6)] lg:block"
                                transition={{ type: "spring", stiffness: 420, damping: 38 }}
                              />
                            )}
                            {isActive && (
                              <motion.span
                                layoutId="arch-bar"
                                aria-hidden="true"
                                className="absolute inset-y-2.5 left-0 hidden w-0.5 rounded-full bg-gradient-to-b from-violet to-accent2 lg:block"
                                transition={{ type: "spring", stiffness: 420, damping: 38 }}
                              />
                            )}
                            <Icon
                              aria-hidden="true"
                              className="relative size-4 shrink-0 text-faint transition-colors group-hover:text-muted group-data-[state=active]:text-accent"
                            />
                            <span className="relative whitespace-nowrap font-medium text-muted transition-colors group-hover:text-ink group-data-[state=active]:text-ink lg:whitespace-normal">
                              {topic.title}
                            </span>
                          </TabsPrimitive.Trigger>
                        );
                      })}
                  </div>
                ))}
              </TabsPrimitive.List>

              {sorted.map((topic, i) => (
                <TabsPrimitive.Content
                  key={topic.slug}
                  value={topic.slug}
                  forceMount
                  className="lab-panel focus-visible:outline-none data-[state=inactive]:hidden"
                >
                  <TopicPanel
                    topic={topic}
                    index={i}
                    total={sorted.length}
                    category={categoryLabel(topic.category)}
                    fallbackLabel={architecture.inPractice}
                  />
                </TabsPrimitive.Content>
              ))}
            </TabsPrimitive.Root>
          </Reveal>
        )}

        <Reveal className="mx-auto mt-14 max-w-3xl">
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
