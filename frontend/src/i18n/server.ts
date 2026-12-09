import type { Locale } from "@/i18n/config";
import { getMessages, type Messages } from "@/i18n/messages";
import { alternatePaths, localizePath, splitLocale } from "@/i18n/routing";

export interface PageI18n {
  locale: Locale;
  t: Messages;
  /** Ruta sin prefijo de idioma (la que entienden Navbar y el selector). */
  pathname: string;
  /** URL pública de esta página en su idioma (canonical, og:url). */
  localizedPath: string;
  /** La misma página en cada idioma (hreflang). */
  alternates: Record<Locale, string>;
}

/**
 * Contexto de idioma de una página .astro. Solo necesita lo que el middleware
 * deja preparado, no todo `Astro`: recibe `{ locals, originPathname }`.
 * `originPathname` es la URL pedida antes de reescribir `/en/...`.
 */
export function getPageI18n(astro: { locals: App.Locals; originPathname: string }): PageI18n {
  const { locale } = astro.locals;
  const { path } = splitLocale(astro.originPathname);
  return {
    locale,
    t: getMessages(locale),
    pathname: path,
    localizedPath: localizePath(path, locale),
    alternates: alternatePaths(path),
  };
}
