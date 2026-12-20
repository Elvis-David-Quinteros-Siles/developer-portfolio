import { defineMessages } from "@/i18n/define";

/**
 * Servicios: traduce el stack a resultados para quien contrata. Cada punto
 * lleva una prueba real (un sistema en producción o un caso documentado).
 */
export const services = defineMessages({
  es: {
    ariaLabel: "Servicios",
    heading: {
      eyebrow: "02 · servicios",
      title: "Cómo puedo ayudarte",
      description: "Lo que entrego, con un sistema en producción detrás de cada punto.",
    },
    proofLabel: "Prueba",
    items: {
      backend: {
        title: "Backends y APIs seguros",
        text: "Inicio de sesión único, 2FA, tokens cifrados, permisos y auditoría. APIs REST y GraphQL con pruebas automatizadas desde el primer día.",
        proof: "SSO de la UAGRM · 5 sistemas · 900+ pruebas",
      },
      ai: {
        title: "IA aplicada en producción",
        text: "Agentes y RAG que responden con tus datos, con evaluaciones, guardrails y trazabilidad. No demos que se rompen el lunes.",
        proof: "Triage AML multiagente con MLOps",
      },
      devops: {
        title: "DevOps y observabilidad",
        text: "Docker, CI/CD, métricas, logs y alertas: despliegues reproducibles y sistemas que avisan antes de fallar.",
        proof: "Este portafolio: 8 servicios en Docker",
      },
      architecture: {
        title: "Arquitectura y plataforma",
        text: "Clean Architecture, eventos y una base común para que los siguientes sistemas nazcan bien hechos.",
        proof: "Infraestructura compartida con observabilidad",
      },
    },
    process: {
      label: "Cómo trabajo",
      steps: [
        { title: "Diagnóstico", text: "Entiendo el problema y el negocio antes de escribir código." },
        { title: "Diseño", text: "Arquitectura y contratos por escrito, con sus trade-offs." },
        { title: "Entrega", text: "Iteraciones cortas, pruebas automatizadas y demos frecuentes." },
        { title: "Operación", text: "Métricas, alertas y documentación para que el sistema se sostenga." },
      ],
    },
  },
  en: {
    ariaLabel: "Services",
    heading: {
      eyebrow: "02 · services",
      title: "How I can help",
      description: "What I deliver, with a production system behind every point.",
    },
    proofLabel: "Proof",
    items: {
      backend: {
        title: "Secure backends and APIs",
        text: "Single sign-on, 2FA, encrypted tokens, permissions and auditing. REST and GraphQL APIs with automated tests from day one.",
        proof: "UAGRM SSO · 5 systems · 900+ tests",
      },
      ai: {
        title: "Applied AI in production",
        text: "Agents and RAG that answer with your data, with evals, guardrails and traceability. Not demos that break on Monday.",
        proof: "Multi-agent AML triage with MLOps",
      },
      devops: {
        title: "DevOps and observability",
        text: "Docker, CI/CD, metrics, logs and alerts: reproducible deployments and systems that warn you before they fail.",
        proof: "This portfolio: 8 services on Docker",
      },
      architecture: {
        title: "Architecture and platform",
        text: "Clean Architecture, events and a shared foundation so the next systems are born well built.",
        proof: "Shared infrastructure with observability",
      },
    },
    process: {
      label: "How I work",
      steps: [
        { title: "Discovery", text: "I understand the problem and the business before writing code." },
        { title: "Design", text: "Architecture and contracts in writing, with their trade-offs." },
        { title: "Delivery", text: "Short iterations, automated tests and frequent demos." },
        { title: "Operation", text: "Metrics, alerts and docs so the system keeps standing." },
      ],
    },
  },
});
