import {
  Bot,
  Database,
  ExternalLink,
  Github,
  MessageSquareText,
  Search,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { ParallaxGlow } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n/I18nProvider";
import type { Messages } from "@/i18n/messages";

/** Demo en vivo (proyecto ~/anime-recommender, servido en anime.edqs.online). */
const DEMO_URL = "https://anime.edqs.online";
const REPO_URL = "https://github.com/Elvis-David-Quinteros-Siles/anime-recommender-llmops";

type Step = keyof Messages["anime"]["steps"];

/** Icono de cada paso del pipeline RAG; el texto sale del catálogo (mismo orden). */
const STEP_ICONS = {
  ask: MessageSquareText,
  search: Search,
  context: Database,
  answer: Bot,
} satisfies Record<Step, LucideIcon>;

const STACK = ["RAG", "LangChain", "Groq", "ChromaDB", "Sentence-Transformers", "Streamlit", "Docker", "Kubernetes"];

/**
 * Demo en vivo del recomendador de anime: explica el pipeline RAG y enlaza
 * a la app desplegada y al repositorio.
 */
export function AnimeRecommender() {
  const { t } = useI18n();
  const m = t.anime;

  return (
    <section id="anime" aria-label={m.ariaLabel} className="relative scroll-mt-20 overflow-hidden bg-surface/30">
      <ParallaxGlow tone="accent2" className="-right-40 top-1/4" speed={0.3} />
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          size="md"
          eyebrow={m.eyebrow}
          title={m.title}
          description={m.description}
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal>
            <Card className="flex h-full flex-col p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">{m.howItWorks}</p>
              <ol className="space-y-4">
                {(Object.keys(STEP_ICONS) as Step[]).map((key) => {
                  const Icon = STEP_ICONS[key];
                  return (
                    <li key={key} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {m.steps[key]}
                    </li>
                  );
                })}
              </ol>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {STACK.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="flex h-full flex-col p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent2">{m.tryWith}</p>
              <ul className="space-y-2">
                {m.examples.map((example) => (
                  <li
                    key={example}
                    className="rounded-lg border border-line-strong px-3 py-2 font-mono text-sm text-ink"
                  >
                    “{example}”
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {m.coldStart}
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Button asChild>
                  <a href={DEMO_URL} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" />
                    {m.openDemo}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={REPO_URL} target="_blank" rel="noreferrer">
                    <Github aria-hidden="true" />
                    {m.viewCode}
                  </a>
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
