import { defineMessages } from "@/i18n/define";

/** Portada: presentación, disponibilidad y llamadas a la acción. */
export const hero = defineMessages({
  es: {
    ariaLabel: "Presentación",
    photoAlt: (name: string) => `Foto de ${name}`,
    available: "disponible",
    githubProjects: "GitHub · Proyectos",
  },
  en: {
    ariaLabel: "Introduction",
    photoAlt: (name: string) => `Photo of ${name}`,
    available: "available",
    githubProjects: "GitHub · Projects",
  },
});
