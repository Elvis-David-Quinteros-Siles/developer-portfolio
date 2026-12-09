import { defineMessages } from "@/i18n/define";

/** Página 404. Las líneas de la terminal simulada quedan en inglés en ambos idiomas. */
export const notFound = defineMessages({
  es: {
    title: "Página no encontrada",
    body: "Esta ruta no existe en el servidor — ni siquiera el gateway sabe qué hacer con ella.",
    hint: "pista: la terminal de la portada acepta comandos de verdad",
    back: "Volver al inicio",
  },
  en: {
    title: "Page not found",
    body: "This route doesn't exist on the server — not even the gateway knows what to do with it.",
    hint: "hint: the terminal on the home page accepts real commands",
    back: "Back to home",
  },
});
