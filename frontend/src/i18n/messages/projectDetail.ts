import { defineMessages } from "@/i18n/define";

/** Detalle de un proyecto (/projects/:slug). */
export const projectDetail = defineMessages({
  es: {
    back: "Proyectos",
    featured: "destacado",
    links: { code: "Código", demo: "Demo", apk: "Descargar APK", video: "Video" },
    story: { problem: "Problema", solution: "Solución", outcome: "Resultado" },
    architecture: "Arquitectura",
    architectureAlt: (title: string) => `Diagrama de arquitectura de ${title}`,
    gallery: "Capturas",
    caseStudy: "caso de estudio",
    toc: "En esta página",
    stack: "Stack",
    links_title: "Enlaces",
    next: "Siguiente proyecto",
    cta: {
      title: "¿Necesitas algo así en tu equipo?",
      text: "Cuéntame el problema y te respondo con una propuesta concreta en menos de 48 h.",
      button: "Hablemos de tu proyecto",
    },
    screenshotAlt: (title: string) => `Captura de ${title}`,
    videoLabel: (title: string) => `Video de demostración de ${title}`,
    notFound: {
      title: "Proyecto no encontrado",
      body: (slug: string) => `El proyecto «${slug}» no existe o fue retirado.`,
      back: "Volver a proyectos",
    },
  },
  en: {
    back: "Projects",
    featured: "featured",
    links: { code: "Code", demo: "Demo", apk: "Download APK", video: "Video" },
    story: { problem: "Problem", solution: "Solution", outcome: "Outcome" },
    architecture: "Architecture",
    architectureAlt: (title: string) => `Architecture diagram of ${title}`,
    gallery: "Screenshots",
    caseStudy: "case study",
    toc: "On this page",
    stack: "Stack",
    links_title: "Links",
    next: "Next project",
    cta: {
      title: "Need something like this on your team?",
      text: "Tell me the problem and I'll reply with a concrete proposal within 48 hours.",
      button: "Let's talk about your project",
    },
    screenshotAlt: (title: string) => `Screenshot of ${title}`,
    videoLabel: (title: string) => `Demo video of ${title}`,
    notFound: {
      title: "Project not found",
      body: (slug: string) => `The project “${slug}” doesn't exist or was removed.`,
      back: "Back to projects",
    },
  },
});
