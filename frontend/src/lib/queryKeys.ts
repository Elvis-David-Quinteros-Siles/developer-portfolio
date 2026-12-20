import type { Locale } from "@/i18n/config";

/**
 * Claves de React Query en un solo sitio: el servidor siembra la caché con
 * ellas (lib/server-data.ts) y los hooks las leen (hooks/usePortfolioData.ts).
 * El idioma forma parte de la clave para que ES y EN nunca compartan datos.
 */
export const queryKeys = {
  profile: (locale: Locale) => ["profile", locale] as const,
  projects: (locale: Locale, featured = false) => ["projects", locale, { featured }] as const,
  skills: (locale: Locale) => ["skills", locale] as const,
  experience: (locale: Locale) => ["experience", locale] as const,
  architecture: (locale: Locale) => ["architecture", locale] as const,
  certifications: (locale: Locale) => ["certifications", locale] as const,
  education: (locale: Locale) => ["education", locale] as const,
  /** El blog no está traducido: los artículos son los mismos en ES y EN. */
  latestPosts: () => ["posts", "latest"] as const,
};
