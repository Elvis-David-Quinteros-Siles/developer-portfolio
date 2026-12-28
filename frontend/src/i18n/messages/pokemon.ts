import { defineMessages } from "@/i18n/define";

/** Página que abre un Pokémon compartido cuando no está instalada Native Hub. */
export const pokemon = defineMessages({
  es: {
    number: (id: number) => `N.º ${id}`,
    description: (name: string) => `Mira a ${name} en Native Hub, una app para Android.`,
    shared: "Compartido desde Native Hub, una app para Android. Si la instalas, estos enlaces se abrirán en ella.",
    missingTitle: "Ese Pokémon no existe",
    missingBody: "Revisa el número del enlace. En Native Hub puedes ver los que sí existen.",
    unavailableTitle: "No pudimos cargar este Pokémon",
    unavailableBody: "El enlace puede estar bien. Vuelve a intentarlo en un momento.",
    retry: "Reintentar",
    download: "Descargar la app",
    project: "Conocer Native Hub",
  },
  en: {
    number: (id: number) => `No. ${id}`,
    description: (name: string) => `See ${name} in Native Hub, an Android app.`,
    shared: "Shared from Native Hub, an Android app. Install it and links like this one will open there.",
    missingTitle: "That Pokémon doesn't exist",
    missingBody: "Check the number in the link. Native Hub shows the ones that do exist.",
    unavailableTitle: "We couldn't load this Pokémon",
    unavailableBody: "The link may be fine. Try again in a moment.",
    retry: "Try again",
    download: "Download the app",
    project: "About Native Hub",
  },
});
