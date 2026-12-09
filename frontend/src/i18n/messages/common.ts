import { defineMessages } from "@/i18n/define";

/** Textos compartidos por varias secciones y formato de fechas. */
export const common = defineMessages({
  es: {
    monthsShort: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
    present: "Actualidad",
    /** Botón de las demos desplegadas (Stocknova, Blog app). */
    openApp: "Abrir app",
    /** Rótulo de la tarjeta de arquitectura de las demos. */
    architectureLabel: "arquitectura",
  },
  en: {
    monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    present: "Present",
    openApp: "Open app",
    architectureLabel: "architecture",
  },
});
