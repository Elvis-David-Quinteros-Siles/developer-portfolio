import type { APIRoute } from "astro";

import { LOCALE_META, LOCALES } from "@/i18n/config";
import { alternatePaths } from "@/i18n/routing";
import { loadPostSlugs, loadProjectSlugs } from "@/lib/server-data";

/**
 * Sitemap dinámico: proyectos y artículos salen de la API (o del fallback).
 * Cada página aparece una vez por idioma, enlazada a sus versiones con
 * `xhtml:link rel="alternate"` (lo que Google pide para sitios multilingües).
 */
export const GET: APIRoute = async ({ site, url }) => {
  const base = site ?? new URL(url.origin);
  const [projects, posts] = await Promise.all([loadProjectSlugs(), loadPostSlugs()]);

  const entries: { path: string; changefreq: string; priority: string }[] = [
    { path: "/", changefreq: "monthly", priority: "1.0" },
    // /blog solo entra al sitemap cuando hay artículos publicados
    ...(posts.length > 0 ? [{ path: "/blog", changefreq: "weekly", priority: "0.8" }] : []),
    ...projects.map((slug) => ({
      path: `/projects/${encodeURIComponent(slug)}`,
      changefreq: "monthly",
      priority: "0.7",
    })),
    { path: "/projects/mis-metas/privacidad", changefreq: "yearly", priority: "0.2" },
    ...posts.map((slug) => ({
      path: `/blog/${encodeURIComponent(slug)}`,
      changefreq: "monthly",
      priority: "0.6",
    })),
  ];

  const urls = entries.flatMap((e) => {
    const alternates = alternatePaths(e.path);
    const links = LOCALES.map(
      (l) =>
        `    <xhtml:link rel="alternate" hreflang="${LOCALE_META[l].htmlLang}" href="${new URL(alternates[l], base).href}"/>`,
    ).join("\n");
    return LOCALES.map(
      (l) => `  <url>
    <loc>${new URL(alternates[l], base).href}</loc>
${links}
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
    );
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
