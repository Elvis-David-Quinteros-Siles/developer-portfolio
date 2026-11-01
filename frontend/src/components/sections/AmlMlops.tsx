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
} from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { ParallaxGlow } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/** Plataforma de triage AML (proyecto aml-multiagent-platform); landing y evidencia en aml.edqs.online. */
const APP_URL = "https://aml.edqs.online";
const EVIDENCE_URL = "https://aml.edqs.online/mlops/";
const PROJECT_URL = "/projects/aml-multiagent-platform";

const PRACTICES = [
  {
    icon: Fingerprint,
    text: "Prompts, reglas, guardrails, política y modelo versionados juntos con una huella SHA-256.",
  },
  {
    icon: GitCompareArrows,
    text: "Gate campeón vs retador en CI: si un KPI empeora más de 0,02, el PR falla aunque pase el umbral.",
  },
  { icon: FlaskConical, text: "Cada corrida de evals en MLflow; prompts en el Prompt Registry con alias champion." },
  {
    icon: EyeOff,
    text: "Muestra de auditoría ciega: el 5 % de los auto-descartes va igual a un analista, sin que lo sepa.",
  },
  { icon: Users, text: "Evaluación en línea con las decisiones de los analistas; los desacuerdos alimentan los evals." },
  { icon: Activity, text: "Deriva del comportamiento del agente por PSI contra la versión aprobada." },
  { icon: BellRing, text: "Alertas Prometheus → Alertmanager con tests en CI y runbook por alerta." },
  { icon: BookOpenCheck, text: "Model card: uso previsto, limitaciones, monitoreo y rollback." },
] as const;

const CYCLE = [
  "cambio (prompt · regla · umbral · modelo)",
  "  → evals: 56 casos, 6 adversarios (MLflow)",
  "  → gate campeón vs retador (CI)",
  "  → promoción: baseline.json + alias champion",
  "  → producción: muestra ciega 5 % · deriva",
  "  → desacuerdo agente-analista",
  "  → nuevo caso de evals ↺",
] as const;

const METRICS = [
  { value: "0", label: "falsos negativos (gate bloqueante)" },
  { value: "90,9 %", label: "falsos positivos descartados" },
  { value: "0 %", label: "alucinaciones" },
] as const;

const STACK = ["LangGraph", "FastAPI", "MLflow", "Prometheus", "Alertmanager", "Grafana", "GitHub Actions"];

/**
 * Triage de alertas AML con agentes de IA, presentado desde el MLOps/LLMOps: cómo se aprueba,
 * se despliega y se vigila un agente que descarta alertas sin humano.
 */
export function AmlMlops() {
  return (
    <section id="aml-mlops" aria-label="Triage AML con MLOps" className="relative scroll-mt-20 overflow-hidden">
      <ParallaxGlow tone="success" className="-left-40 top-1/3" speed={0.3} />
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="lab · mlops · llmops"
          title="Triage AML con agentes de IA, gobernado con MLOps"
          description="Un agente que descarta alertas de lavado de dinero sin humano necesita lo mismo que cualquier modelo en un banco: saber qué versión está aprobada, impedir que una peor llegue a producción y enterarse cuando deja de comportarse como cuando se aprobó."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal>
            <Card className="flex h-full flex-col p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">prácticas</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {PRACTICES.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {text}
                  </li>
                ))}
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
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-violet">el ciclo</p>
              <pre className="overflow-x-auto rounded-lg border border-line-strong p-4 font-mono text-xs leading-relaxed text-ink">
                {CYCLE.join("\n")}
              </pre>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {METRICS.map(({ value, label }) => (
                  <div key={label}>
                    <p className="font-mono text-xl font-semibold text-ink">{value}</p>
                    <p className="mt-1 text-xs leading-snug text-muted">{label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden="true" />
                Métricas del campeón con LLM simulado sobre 56 casos etiquetados; la página de evidencia muestra cada
                cifra y sus límites.
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Button asChild>
                  <a href={EVIDENCE_URL} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" />
                    Ver evidencia MLOps
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={APP_URL} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" />
                    Plataforma
                  </a>
                </Button>
                <Button asChild variant="ghost">
                  <a href={PROJECT_URL}>Caso completo</a>
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
