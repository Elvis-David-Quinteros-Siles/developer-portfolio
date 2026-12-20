import { defineMessages } from "@/i18n/define";

/** Proyectos destacados y portada de proyecto (compartida con el detalle). */
export const projects = defineMessages({
  es: {
    ariaLabel: "Proyectos",
    heading: {
      eyebrow: "04 · proyectos",
      title: "Proyectos destacados",
      description:
        "Sistemas reales con problema, solución y resultado. Cada uno tiene su historia técnica completa.",
    },
    featured: "destacado",
    viewCase: "Ver caso completo",
    more: {
      title: "Índice de proyectos",
      ariaLabel: "Otros proyectos",
    },
    cardAriaLabel: (title: string) => `Ver detalle del proyecto ${title}`,
    cover: {
      alt: (title: string) => `Portada del proyecto ${title}`,
      generatedAlt: (title: string) => `Portada generada del proyecto ${title}`,
    },
  },
  en: {
    ariaLabel: "Projects",
    heading: {
      eyebrow: "04 · projects",
      title: "Featured projects",
      description:
        "Real systems with a problem, a solution and an outcome. Each one has its full technical story.",
    },
    featured: "featured",
    viewCase: "Read the full case",
    more: {
      title: "Project index",
      ariaLabel: "Other projects",
    },
    cardAriaLabel: (title: string) => `View details of the ${title} project`,
    cover: {
      alt: (title: string) => `Cover of the ${title} project`,
      generatedAlt: (title: string) => `Generated cover of the ${title} project`,
    },
  },
});
