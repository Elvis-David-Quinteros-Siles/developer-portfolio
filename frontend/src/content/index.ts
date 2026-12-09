import type { Locale } from "@/i18n/config";
import { fallbackContent as es } from "@/content/fallback";
import type { PortfolioContent } from "@/content/types";
import type { Post, Project } from "@/types/api";

export type { PortfolioContent } from "@/content/types";

/**
 * Contenido local por idioma: lo que se pinta si la API no responde. Un
 * idioma nuevo añade aquí su módulo (el tipo obliga a que no falte ninguno).
 *
 * TODO(i18n fase 4): `en` apunta al español hasta tener content/fallback.en.ts.
 */
const contentByLocale: Record<Locale, PortfolioContent> = {
  es,
  en: es,
};

export function getFallbackContent(locale: Locale): PortfolioContent {
  return contentByLocale[locale];
}

export function findFallbackProject(locale: Locale, slug: string): Project | undefined {
  return contentByLocale[locale].projects.find((p) => p.slug === slug);
}

export function findFallbackPost(locale: Locale, slug: string): Post | undefined {
  return contentByLocale[locale].posts.find((p) => p.slug === slug);
}
