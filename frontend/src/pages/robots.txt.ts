import type { APIRoute } from "astro";

/** robots.txt con el sitemap en el mismo dominio que el canonical (`site`). */
export const GET: APIRoute = ({ site, url }) => {
  const base = site ?? new URL(url.origin);
  const body = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /graphql

Sitemap: ${new URL("/sitemap.xml", base).href}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
};
