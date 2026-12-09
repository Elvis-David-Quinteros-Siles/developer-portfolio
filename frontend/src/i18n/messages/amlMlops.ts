import { defineMessages } from "@/i18n/define";

/** Sección «Triage AML con MLOps». */
export const amlMlops = defineMessages({
  es: {
    ariaLabel: "Triage AML con MLOps",
    eyebrow: "lab · mlops · llmops",
    title: "Triage AML con agentes de IA, gobernado con MLOps",
    description:
      "Un agente que descarta alertas de lavado de dinero sin humano necesita lo mismo que cualquier modelo en un banco: saber qué versión está aprobada, impedir que una peor llegue a producción y enterarse cuando deja de comportarse como cuando se aprobó.",
    practicesLabel: "prácticas",
    practices: {
      fingerprint:
        "Prompts, reglas, guardrails, política y modelo versionados juntos con una huella SHA-256.",
      gate: "Gate campeón vs retador en CI: si un KPI empeora más de 0,02, el PR falla aunque pase el umbral.",
      mlflow: "Cada corrida de evals en MLflow; prompts en el Prompt Registry con alias champion.",
      blindAudit:
        "Muestra de auditoría ciega: el 5 % de los auto-descartes va igual a un analista, sin que lo sepa.",
      onlineEval:
        "Evaluación en línea con las decisiones de los analistas; los desacuerdos alimentan los evals.",
      drift: "Deriva del comportamiento del agente por PSI contra la versión aprobada.",
      alerts: "Alertas Prometheus → Alertmanager con tests en CI y runbook por alerta.",
      modelCard: "Model card: uso previsto, limitaciones, monitoreo y rollback.",
    },
    cycleLabel: "el ciclo",
    cycle: [
      "cambio (prompt · regla · umbral · modelo)",
      "  → evals: 56 casos, 6 adversarios (MLflow)",
      "  → gate campeón vs retador (CI)",
      "  → promoción: baseline.json + alias champion",
      "  → producción: muestra ciega 5 % · deriva",
      "  → desacuerdo agente-analista",
      "  → nuevo caso de evals ↺",
    ],
    metrics: {
      falseNegatives: { value: "0", label: "falsos negativos (gate bloqueante)" },
      falsePositives: { value: "90,9 %", label: "falsos positivos descartados" },
      hallucinations: { value: "0 %", label: "alucinaciones" },
    },
    metricsNote:
      "Métricas del campeón con LLM simulado sobre 56 casos etiquetados; la página de evidencia muestra cada cifra y sus límites.",
    evidence: "Ver evidencia MLOps",
    platform: "Plataforma",
    fullCase: "Caso completo",
  },
  en: {
    ariaLabel: "AML triage with MLOps",
    eyebrow: "lab · mlops · llmops",
    title: "AML triage with AI agents, governed with MLOps",
    description:
      "An agent that dismisses money-laundering alerts with no human in the loop needs the same as any model in a bank: knowing which version is approved, stopping a worse one from reaching production, and noticing when it stops behaving the way it did when it was approved.",
    practicesLabel: "practices",
    practices: {
      fingerprint:
        "Prompts, rules, guardrails, policy and model versioned together under a SHA-256 fingerprint.",
      gate: "Champion vs challenger gate in CI: if a KPI degrades by more than 0.02, the PR fails even if it clears the threshold.",
      mlflow: "Every eval run tracked in MLflow; prompts in the Prompt Registry under a champion alias.",
      blindAudit:
        "Blind audit sample: 5% of auto-dismissals still go to an analyst, who doesn't know which ones.",
      onlineEval: "Online evaluation against analyst decisions; disagreements feed back into the evals.",
      drift: "Agent behavior drift measured with PSI against the approved version.",
      alerts: "Prometheus → Alertmanager alerts, tested in CI, with a runbook per alert.",
      modelCard: "Model card: intended use, limitations, monitoring and rollback.",
    },
    cycleLabel: "the cycle",
    cycle: [
      "change (prompt · rule · threshold · model)",
      "  → evals: 56 cases, 6 adversarial (MLflow)",
      "  → champion vs challenger gate (CI)",
      "  → promotion: baseline.json + champion alias",
      "  → production: 5% blind sample · drift",
      "  → agent-analyst disagreement",
      "  → new eval case ↺",
    ],
    metrics: {
      falseNegatives: { value: "0", label: "false negatives (blocking gate)" },
      falsePositives: { value: "90.9%", label: "false positives dismissed" },
      hallucinations: { value: "0%", label: "hallucinations" },
    },
    metricsNote:
      "Champion metrics with a simulated LLM over 56 labeled cases; the evidence page shows every figure and its limits.",
    evidence: "View MLOps evidence",
    platform: "Platform",
    fullCase: "Full case study",
  },
});
