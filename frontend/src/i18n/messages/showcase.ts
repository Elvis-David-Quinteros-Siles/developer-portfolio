import { defineMessages } from "@/i18n/define";

/** Showcase parallax: cabecera y etiquetas de cada tipo de tarjeta. */
export const showcase = defineMessages({
  es: {
    ariaLabel: "Showcase de proyectos, arquitectura y stack",
    header: {
      eyebrow: "00 · showcase",
      titleLead: "Sistemas que se pueden",
      titleHighlight: "levantar y defender",
      description:
        "Proyectos, patrones de arquitectura y el stack con el que los construyo. Cada tarjeta lleva a la historia técnica completa: problema, decisión y resultado.",
    },
    kinds: {
      project: "proyecto",
      stack: "stack",
      patterns: "patrón",
      infra: "infraestructura",
      observability: "observabilidad",
    },
    skillsDescription: (count: number) => `${count} tecnologías · nivel y años en la sección Stack`,
  },
  en: {
    ariaLabel: "Showcase of projects, architecture and stack",
    header: {
      eyebrow: "00 · showcase",
      titleLead: "Systems you can",
      titleHighlight: "spin up and defend",
      description:
        "Projects, architecture patterns and the stack I build them with. Every card leads to the full technical story: problem, decision and outcome.",
    },
    kinds: {
      project: "project",
      stack: "stack",
      patterns: "pattern",
      infra: "infrastructure",
      observability: "observability",
    },
    skillsDescription: (count: number) =>
      `${count} ${count === 1 ? "technology" : "technologies"} · level and years in the Stack section`,
  },
});
