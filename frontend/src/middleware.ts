import { defineMiddleware } from "astro:middleware";

import { DEFAULT_LOCALE } from "@/i18n/config";
import { splitLocale } from "@/i18n/routing";

/**
 * Enrutado por idioma sin duplicar páginas: `/en/projects/x` se reescribe a
 * `/projects/x` y el idioma viaja en `Astro.locals.locale`. Cada página existe
 * una sola vez y renderiza en el idioma que le llega.
 *
 * `/es/...` redirige a la ruta sin prefijo para que cada contenido tenga una
 * única URL canónica.
 */
export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search } = context.url;
  const { locale, path } = splitLocale(pathname);

  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    return context.redirect(`${pathname.slice(DEFAULT_LOCALE.length + 1) || "/"}${search}`, 301);
  }

  context.locals.locale = locale;
  if (locale === DEFAULT_LOCALE) return next();
  // `/en` sin barra final también es la portada en inglés
  return next(`${path}${search}`);
});
