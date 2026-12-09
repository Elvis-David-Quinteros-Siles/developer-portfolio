/**
 * Única fuente de verdad de los idiomas del sitio. Añadir un idioma es añadirlo
 * aquí: el compilador señala después cada catálogo de mensajes al que le falta.
 */
export const LOCALES = ["es", "en"] as const;

export type Locale = (typeof LOCALES)[number];

/** Idioma de las rutas sin prefijo (`/`, `/projects/x`). */
export const DEFAULT_LOCALE: Locale = "es";

interface LocaleMeta {
  /** Atributo `lang` de <html> y `hreflang`. */
  htmlLang: string;
  /** `og:locale`. */
  ogLocale: string;
  /** Texto del selector de idioma. */
  shortLabel: string;
  /** Nombre del idioma en su propio idioma (accesibilidad del selector). */
  nativeName: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  es: { htmlLang: "es", ogLocale: "es_ES", shortLabel: "ES", nativeName: "Español" },
  en: { htmlLang: "en", ogLocale: "en_US", shortLabel: "EN", nativeName: "English" },
};

// env.d.ts no puede importar tipos (es un script global): si se añade un idioma
// a LOCALES y no a App.Locals["locale"], esta línea deja de compilar.
type Equals<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
const localsInSync: Equals<App.Locals["locale"], Locale> = true;
void localsInSync;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}
