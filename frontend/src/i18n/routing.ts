import { DEFAULT_LOCALE, isLocale, LOCALES, type Locale } from "@/i18n/config";

/**
 * Esquema de URLs: el idioma por defecto va sin prefijo y el resto con
 * `/<locale>` delante (`/en/projects/x`). Funciones puras: las usan igual el
 * middleware, las páginas de Astro y los componentes React.
 */

export interface LocalizedPath {
  locale: Locale;
  /** Ruta sin el prefijo de idioma; siempre empieza por "/". */
  path: string;
}

/** "/en/projects/x" → { locale: "en", path: "/projects/x" }. */
export function splitLocale(pathname: string): LocalizedPath {
  const [, first, ...rest] = pathname.split("/");
  if (first !== DEFAULT_LOCALE && isLocale(first)) {
    return { locale: first, path: `/${rest.join("/")}` };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
}

/**
 * Ruta interna → ruta pública en `locale`. Acepta ancla y query:
 * localizePath("/#about", "en") → "/en/#about".
 */
export function localizePath(path: string, locale: Locale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return normalized;
  return normalized === "/" ? `/${locale}/` : `/${locale}${normalized}`;
}

/** La misma página en cada idioma (para hreflang y el selector). */
export function alternatePaths(path: string): Record<Locale, string> {
  return Object.fromEntries(LOCALES.map((l) => [l, localizePath(path, l)])) as Record<
    Locale,
    string
  >;
}
