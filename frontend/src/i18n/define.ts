import type { Locale } from "@/i18n/config";

type OtherLocales = Exclude<Locale, "es">;

/**
 * Declara un catálogo de mensajes en todos los idiomas. El español define la
 * forma (claves y firmas de las funciones) y el resto debe cumplirla: una clave
 * de menos o de más en `en` es un error de compilación, no un texto vacío en
 * producción.
 *
 * Los mensajes pueden ser texto, listas o funciones para interpolar
 * (`(n: number) => string`), así cada idioma resuelve su propia gramática.
 */
export function defineMessages<T>(
  catalog: { es: T } & { [L in OtherLocales]: NoInfer<T> },
): Record<Locale, T> {
  return catalog;
}
