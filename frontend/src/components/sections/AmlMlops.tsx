import {
  Activity,
  BellRing,
  BookOpenCheck,
  ExternalLink,
  EyeOff,
  Fingerprint,
  FlaskConical,
  GitCompareArrows,
  ShieldCheck,
  Users,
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

/** Plataforma de triage AML (proyecto aml-multiagent-platform); landing y evidencia en aml.edqs.online. */
const APP_URL = "https://aml.edqs.online";
const EVIDENCE_URL = "https://aml.edqs.online/mlops/";
const PROJECT_URL = "/projects/aml-multiagent-platform";

type Practice = keyof Messages["amlMlops"]["practices"];

/** Icono de cada práctica; el texto sale del catálogo (mismo orden). */
const PRACTICE_ICONS = {
  fingerprint: Fingerprint,
  gate: GitCompareArrows,
  mlflow: FlaskConical,
  blindAudit: EyeOff,
  onlineEval: Users,
  drift: Activity,
  alerts: BellRing,
  modelCard: BookOpenCheck,
} satisfies Record<Practice, LucideIcon>;

const STACK = ["LangGraph", "FastAPI", "MLflow", "Prometheus", "Alertmanager", "Grafana", "GitHub Actions"];

/**
 * Triage de alertas AML con agentes de IA, presentado desde el MLOps/LLMOps: cómo se aprueba,
 * se despliega y se vigila un agente que descarta alertas sin humano.
 */
export function AmlMlops() {
  const { t, href } = useI18n();
  const m = t.amlMlops;

  return (
    <section id="aml-mlops" aria-label={m.ariaLabel} className="relative scroll-mt-20 overflow-hidden">
      <ParallaxGlow tone="accent2" className="-left-40 top-1/3" speed={0.3} />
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
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">{m.practicesLabel}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {(Object.keys(PRACTICE_ICONS) as Practice[]).map((key) => {
                  const Icon = PRACTICE_ICONS[key];
                  return (
                    <li key={key} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {m.practices[key]}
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
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent2">{m.cycleLabel}</p>
              <pre className="overflow-x-auto rounded-lg border border-line-strong p-4 font-mono text-xs leading-relaxed text-ink">
                {m.cycle.join("\n")}
              </pre>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {Object.entries(m.metrics).map(([key, { value, label }]) => (
                  <div key={key}>
                    <p className="font-mono text-xl font-semibold text-ink">{value}</p>
                    <p className="mt-1 text-xs leading-snug text-muted">{label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden="true" />
                {m.metricsNote}
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Button asChild>
                  <a href={EVIDENCE_URL} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" />
                    {m.evidence}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={APP_URL} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" />
                    {m.platform}
                  </a>
                </Button>
                <Button asChild variant="ghost">
                  <a href={href(PROJECT_URL)}>{m.fullCase}</a>
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
