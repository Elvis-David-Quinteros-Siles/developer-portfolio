import { defineMessages } from "@/i18n/define";

/** Detalle de un proyecto (/projects/:slug). */
export const projectDetail = defineMessages({
  es: {
    back: "Proyectos",
    featured: "destacado",
    links: { code: "Código", demo: "Demo", video: "Video" },
    story: { problem: "Problema", solution: "Solución", outcome: "Resultado" },
    architecture: "Arquitectura",
    architectureAlt: (title: string) => `Diagrama de arquitectura de ${title}`,
    gallery: "Capturas",
    screenshotAlt: (title: string) => `Captura de ${title}`,
    notFound: {
      title: "Proyecto no encontrado",
      body: (slug: string) => `El proyecto «${slug}» no existe o fue retirado.`,
      back: "Volver a proyectos",
    },
  },
  en: {
    back: "Projects",
    featured: "featured",
    links: { code: "Code", demo: "Demo", video: "Video" },
    story: { problem: "Problem", solution: "Solution", outcome: "Outcome" },
    architecture: "Architecture",
    architectureAlt: (title: string) => `Architecture diagram of ${title}`,
    gallery: "Screenshots",
    screenshotAlt: (title: string) => `Screenshot of ${title}`,
    notFound: {
      title: "Project not found",
      body: (slug: string) => `The project “${slug}” doesn't exist or was removed.`,
      back: "Back to projects",
    },
  },
});
