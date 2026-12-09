import { defineMessages } from "@/i18n/define";

/**
 * Idiomas que hablo (bloque dentro de Educación). Es contenido estático, no
 * de la API: para cambiar un nivel basta con editar este catálogo.
 */
export const languages = defineMessages({
  es: {
    title: "Idiomas",
    items: [
      { name: "Español", level: "Nativo" },
      { name: "Inglés", level: "Intermedio" },
    ],
  },
  en: {
    title: "Languages",
    items: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "Intermediate" },
    ],
  },
});
