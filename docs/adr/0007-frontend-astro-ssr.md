# ADR-0007: Frontend con Astro en SSR (islas React)

**Estado:** Aceptada · **Fecha:** 2026-10-17 · **Sustituye en parte a:** ADR-0002 (el servicio sigue siendo propio; cambia cómo se sirve)

## Contexto
La SPA (React + Vite, servida como estáticos por nginx) entregaba un
`index.html` con un `<div id="root">` vacío: buscadores, previsualizaciones de
enlaces y lectores automáticos veían una página casi sin contenido. Además el
canonical, `og:url`, `robots.txt` y `sitemap.xml` apuntaban a un dominio
(`elvisquinteros.dev`) que no es el que sirve el sitio (`edqs.online`).

## Decisión
El frontend pasa a **Astro en modo servidor** (`output: "server"`, adaptador
`@astrojs/node` standalone en `:8080`):

- Cada ruta es una página `.astro` que pide los datos al gateway por la red
  interna (`API_INTERNAL_URL`, `src/lib/server-data.ts`) y renderiza el HTML
  completo. Caché en memoria de 60 s y respaldo en `content/fallback.ts`.
- Los componentes React existentes se conservan como **una isla por página**
  (`src/islands/`), hidratada con `client:load` y con la caché de TanStack
  Query precargada con los datos del servidor (sin peticiones duplicadas).
- Metadatos por página (título, descripción, canonical, Open Graph, JSON-LD)
  en `src/layouts/Base.astro`; `robots.txt` y `sitemap.xml` son endpoints
  dinámicos. Todo deriva de `site` (`SITE_URL`, por defecto `https://edqs.online`).
- 404 reales: rutas, proyectos y artículos inexistentes devuelven estado 404.

Se eligió SSR frente a SSG porque proyectos y artículos viven en la base de
datos: un build estático exigiría reconstruir la imagen al publicar contenido.

## Consecuencias
- (+) Contenido visible sin JavaScript; títulos y OG por proyecto/artículo.
- (+) Sitemap siempre al día con la base de datos.
- (+) Sin Apollo ni React Router: menos JS en el navegador.
- (−) El contenedor ejecuta Node (más RAM que nginx estático: límite 256 Mi).
- (−) El frontend depende del gateway en runtime; mitigado con caché y fallback.
