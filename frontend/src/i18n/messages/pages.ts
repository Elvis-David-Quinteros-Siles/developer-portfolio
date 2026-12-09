import { defineMessages } from "@/i18n/define";

/** Títulos y descripciones SEO de cada página (.astro). */
export const pages = defineMessages({
  es: {
    home: { jobTitle: "Backend Engineer · Software Architect · DevOps" },
    project: { notFoundTitle: "Proyecto no encontrado" },
    blog: {
      title: "Blog",
      description:
        "Notas de ingeniería: arquitectura, backend y operaciones. Escritas desde producción, no desde la teoría.",
    },
    post: { notFoundTitle: "Artículo no encontrado" },
  },
  en: {
    home: { jobTitle: "Backend Engineer · Software Architect · DevOps" },
    project: { notFoundTitle: "Project not found" },
    blog: {
      title: "Blog",
      description:
        "Engineering notes: architecture, backend and operations. Written from production, not from theory.",
    },
    post: { notFoundTitle: "Article not found" },
  },
});
