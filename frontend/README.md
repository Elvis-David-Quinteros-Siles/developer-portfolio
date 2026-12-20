# frontend — portfolio en Astro (SSR + islas React)

Servidor SSR de Astro (adaptador Node standalone) en `:8080`; solo el nginx edge
publica puerto (ver `docs/CONTRACTS.md`). Cada página sale del servidor con el
contenido ya renderizado y los componentes React se hidratan como islas
(ADR-0007).

## Stack

- **Astro 7** (`output: "server"`, `@astrojs/node`) — páginas en `src/pages`, layout SEO en `src/layouts/Base.astro`.
- **React 19 + TypeScript** — una isla por página (`src/islands/`), alias `@/` → `src/`.
- **TailwindCSS v4** — design tokens propios en `src/index.css` (`@theme`): fondo `#0a0a0f`, acento cian eléctrico + violeta, texto zinc, bordes con transparencia.
- **shadcn/ui (estilo)** — componentes propios en `src/components/ui` (button, card, badge, tabs, input…), con Radix (`Slot`, `Tabs`) + CVA.
- **Framer Motion** — reveals on-scroll, stagger del hero, menú móvil; `MotionConfig reducedMotion="user"`.
- **TanStack Query v5** — REST `/api/v1` (envelope `{data, meta}`) vía `src/lib/api.ts`, con la caché precargada desde el servidor.
- **GraphQL** — blog vía `/graphql` con `fetch` (`src/features/blog/graphql.ts`), paginación por cursor.
- **Zustand** — estado UI global (menú móvil).
- **React Hook Form + Zod** — formulario de contacto (validaciones del contrato, honeypot, ReCaptcha opcional, manejo del 429).
- **@fontsource** — Inter Variable + JetBrains Mono self-hosted (sin CDNs externos), con preload de la fuente crítica.

## Datos y resiliencia

- **Servidor** (`src/lib/server-data.ts`): pide los datos al gateway por la red
  interna (`API_INTERNAL_URL`, por defecto `http://gateway:8080`), con caché en
  memoria de 60 s. Si la API falla sirve lo último bueno o, si no hay nada,
  `src/content/fallback.ts` (el mismo dataset demo del seed).
- **Navegador**: rutas relativas (`/api/v1`, `/graphql`) que enruta nginx; solo
  se usan para el formulario de contacto y para filtrar/paginar el blog.

La web **nunca se ve rota**, con o sin backend.

## Desarrollo

```bash
npm install
API_INTERNAL_URL=http://localhost npm run dev   # http://localhost:5173
npm run build      # astro check (tipos) + build de producción
npm run start      # sirve dist/ (node ./dist/server/entry.mjs)
npm run lint       # ESLint flat config
npm run typecheck  # astro check
```

## Docker

```bash
docker build -t portfolio-frontend --build-arg SITE_URL=https://edqs.online .
docker run --rm -p 8080:8080 -e API_INTERNAL_URL=http://gateway:8080 portfolio-frontend
```

Multi-stage: `node:22-alpine` (npm ci → lint → `astro check` + build) →
`node:22-alpine` con solo dependencias de producción, uid 1000 y healthcheck
`wget /robots.txt` (igual que el compose).

| Variable           | Cuándo   | Default                | Uso                                             |
|--------------------|----------|------------------------|-------------------------------------------------|
| `SITE_URL`         | build    | `https://edqs.online`  | Dominio canónico: canonical, og:url, sitemap, robots |
| `VITE_APP_NAME`    | build    | `Portfolio`            | Nombre en el pie                                |
| `API_INTERNAL_URL` | runtime  | `http://gateway:8080`  | Gateway que consulta el servidor SSR            |

## SEO

- HTML completo renderizado en servidor en todas las rutas.
- Por página: título, descripción, canonical, Open Graph, Twitter Card y JSON-LD
  (`Person` en la portada, `BlogPosting` en cada artículo) — `src/layouts/Base.astro`.
- `/robots.txt` y `/sitemap.xml` dinámicos (`src/pages/*.ts`): el sitemap lista
  proyectos y artículos de la base de datos.
- Estado 404 real (con `noindex`) para rutas, proyectos y artículos inexistentes.
- Multilingüe: `<link rel="alternate" hreflang>` (es, en, x-default) en cada
  página y `xhtml:link` en el sitemap, con una URL canónica por idioma.

## Idiomas (i18n)

Español en `/` e inglés en `/en/` (`/en/projects/x`, `/en/blog`…). Todo vive en
`src/i18n/`:

| Pieza                 | Responsabilidad                                                     |
|-----------------------|---------------------------------------------------------------------|
| `config.ts`           | Única fuente de verdad: `LOCALES`, `DEFAULT_LOCALE`, metadatos      |
| `routing.ts`          | Funciones puras: `splitLocale`, `localizePath`, `alternatePaths`    |
| `../middleware.ts`    | `/en/x` se reescribe a `/x` con `locals.locale = "en"`: cada página existe una sola vez |
| `define.ts`           | `defineMessages({ es, en })`: el español fija la forma y el compilador exige el resto |
| `messages/<ns>.ts`    | Un catálogo por sección/vista, con todos sus idiomas juntos         |
| `messages/index.ts`   | Registro de catálogos → `getMessages(locale)`                       |
| `I18nProvider.tsx`    | Contexto React: `useI18n()` → `{ locale, t, href, format }`         |
| `server.ts`           | `getPageI18n(Astro)` para las páginas `.astro`                      |
| `format.ts`           | Fechas con meses del catálogo (Intl daría distinto en Node y navegador) |

```tsx
const { t, href, format } = useI18n();
<a href={href("/#contact")}>{t.layout.nav.links.contact}</a>
<time>{format.month(exp.start_date)}</time>
```

- **Textos nuevos:** añadir la clave en `es` y en `en` del catálogo de la sección.
  Si falta en un idioma, `npm run build` falla.
- **Sección nueva:** crear `messages/<ns>.ts` con `defineMessages` y registrarlo
  en `messages/index.ts`.
- **Idioma nuevo:** añadirlo a `LOCALES` y `LOCALE_META`; el typecheck marca cada
  catálogo y cada `Record<Locale, …>` (p. ej. `content/index.ts`) que falte.
- **CV por idioma:** `layout.nav.cvHref` (`/cv.pdf`, `/cv-en.pdf`). Ambos CV se
  generan desde `brand/cv-es.html` y `brand/cv-en.html` con
  `scripts/render-cv.py` (el comando con Docker está en la cabecera del HTML).
- **Contenido de la API:** se pide con `?lang=<locale>` (salvo el idioma por
  defecto); la API devuelve cada campo traducido o, si falta, el español
  (contrato en `docs/I18N-CONTENT.md`). Las claves de React Query
  (`lib/queryKeys.ts`) y la caché SSR incluyen el idioma.
- **Fallback local:** `content/fallback.ts` (español, a mano) y
  `content/fallback.<lang>.ts`, generado desde la API con
  `scripts/generate-fallback.py <lang>` (comando con Docker en su cabecera).
  Regenerarlo tras cambiar traducciones.

## Estructura

```
src/
├── pages/           # rutas Astro: index, projects/[slug], blog/, blog/[slug], 404,
│                    # robots.txt.ts, sitemap.xml.ts
├── layouts/         # Base.astro (head SEO, fuentes, estilos)
├── islands/         # una isla React por página (Shell + vista)
├── views/           # Home, ProjectDetail, Blog, BlogPost, NotFound
├── components/
│   ├── ui/          # kit estilo shadcn
│   ├── layout/      # Shell (providers), Navbar (glass), Footer, SectionHeading
│   ├── motion/      # Reveal (fade/slide on-scroll)
│   └── sections/    # Hero (terminal typewriter), About, Skills, Experience,
│                    # Projects, Architecture (+ SystemDiagram SVG animado),
│                    # Certifications, Education, Contact
├── features/blog/   # cliente GraphQL + PostCard
├── hooks/           # usePortfolioData (queries resilientes)
├── lib/             # api.ts (REST tipado), server-data.ts (SSR), queryClient.ts, queryKeys.ts, utils.ts
├── i18n/            # idiomas: config, rutas, catálogos de mensajes, provider (ver «Idiomas»)
├── middleware.ts    # prefijo de idioma → Astro.locals.locale
├── content/         # fallback.ts (dataset espejo del seed) + index.ts (fallback por idioma)
├── store/           # ui.ts (Zustand)
└── types/           # tipos espejo de docs/DATABASE.md
```
