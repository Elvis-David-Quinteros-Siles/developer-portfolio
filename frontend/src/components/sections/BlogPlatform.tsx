import {
  ExternalLink,
  FolderTree,
  Github,
  Heart,
  ImageUp,
  KeyRound,
  Mail,
  PenLine,
  Timer,
  UserRound,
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

/** App en producción (proyecto ~/drf-nextjs-blog, servido en blog.edqs.online). */
const APP_URL = "https://blog.edqs.online";
const REPO_URL = "https://github.com/Elvis-David-Quinteros-Siles/drf-nextjs-blog";

type Feature = keyof Messages["blogPlatform"]["features"];

/** Icono de cada funcionalidad; el texto sale del catálogo (mismo orden). */
const FEATURE_ICONS = {
  auth: KeyRound,
  editor: PenLine,
  categories: FolderTree,
  analytics: Heart,
  profiles: UserRound,
  uploads: ImageUp,
  newsletter: Mail,
  tasks: Timer,
} satisfies Record<Feature, LucideIcon>;

const STACK = ["Django REST", "Next.js", "Redux", "Tailwind", "Celery", "Redis", "PostgreSQL", "MinIO", "Docker"];

/**
 * Plataforma de blog full stack en producción: funcionalidades, arquitectura
 * de despliegue y enlaces a la app y al repositorio.
 */
export function BlogPlatform() {
  const { t } = useI18n();
  const m = t.blogPlatform;

  return (
    <section id="blog-app" aria-label={m.ariaLabel} className="relative scroll-mt-20 overflow-hidden bg-surface/30">
      <ParallaxGlow tone="accent2" className="-right-40 top-1/3" speed={0.3} />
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
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">{m.featuresLabel}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {(Object.keys(FEATURE_ICONS) as Feature[]).map((key) => {
                  const Icon = FEATURE_ICONS[key];
                  return (
                    <li key={key} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {m.features[key]}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {STACK.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="flex h-full flex-col p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent2">{t.common.architectureLabel}</p>
              <pre className="overflow-x-auto rounded-lg border border-line-strong p-4 font-mono text-xs leading-relaxed text-ink">
                {m.flow.join("\n")}
              </pre>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                {m.sharedInfra}
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Button asChild>
                  <a href={APP_URL} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" />
                    {t.common.openApp}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={REPO_URL} target="_blank" rel="noreferrer">
                    <Github aria-hidden="true" />
                    {m.code}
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
