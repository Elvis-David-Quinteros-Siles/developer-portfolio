interface ImportMetaEnv {
  readonly VITE_APP_NAME?: string;
}

declare namespace App {
  interface Locals {
    /**
     * Idioma de la petición; lo fija src/middleware.ts a partir de la URL.
     * Debe coincidir con `Locale` de src/i18n/config.ts (lo comprueba config.ts).
     */
    locale: "es" | "en";
  }
}
