import type { APIRoute } from "astro";

import { loadPostSlugs, loadProjectSlugs } from "@/lib/server-data";

/** Sitemap dinámico: proyectos y artículos salen de la API (o del fallback). */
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
    ...posts.map((slug) => ({
      path: `/blog/${encodeURIComponent(slug)}`,
      changefreq: "monthly",
      priority: "0.6",
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${new URL(e.path, base).href}</loc>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
