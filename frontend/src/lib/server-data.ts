/**
 * Datos para el render en servidor (solo se importa desde páginas .astro).
 *
 * El servidor de Astro llama al gateway por la red interna (sin pasar por el
 * nginx edge). Cada respuesta se cachea en memoria TTL_MS: así una ráfaga de
 * visitas no agota el rate limit del gateway, que ve todas estas peticiones
 * desde la misma IP. Si la API falla se sirve lo último bueno y, si no hay
 * nada, el contenido local de content/ (por idioma): la web nunca sale vacía.
 *
 * Todo se cachea por idioma. El blog aún no está traducido: sus artículos se
 * sirven en el idioma original desde cualquier ruta.
 */
import { findFallbackPost, findFallbackProject, getFallbackContent } from "@/content";
import { fetchPost, fetchPosts } from "@/features/blog/graphql";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/config";
import { createApi, type Api } from "@/lib/api";
import type { QuerySeed } from "@/lib/queryClient";
import { queryKeys } from "@/lib/queryKeys";
import type { Post, PostSummary, Project } from "@/types/api";

const INTERNAL_URL = (process.env.API_INTERNAL_URL ?? "http://gateway:8080").replace(/\/$/, "");
const GRAPHQL_URL = `${INTERNAL_URL}/graphql`;

const apis = new Map<Locale, Api>();
function apiFor(locale: Locale): Api {
  let client = apis.get(locale);
  if (!client) {
    client = createApi(`${INTERNAL_URL}/api/v1`, locale);
    apis.set(locale, client);
  }
  return client;
}

const TTL_MS = 60_000;
const cache = new Map<string, { at: number; value: unknown }>();

async function cached<T>(key: string, load: () => Promise<T>, fallback: T): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value as T;
  try {
    const value = await load();
    cache.set(key, { at: Date.now(), value });
    return value;
  } catch {
    return hit ? (hit.value as T) : fallback;
  }
}

const getProfile = (locale: Locale) =>
  cached(`${locale}:profile`, apiFor(locale).profile, getFallbackContent(locale).profile);
const getProjects = (locale: Locale) =>
  cached(
    `${locale}:projects`,
    () => apiFor(locale).projects(),
    getFallbackContent(locale).projects,
  );

/** Semilla mínima de todas las páginas: el Footer necesita el perfil. */
export async function loadLayoutSeed(locale: Locale): Promise<QuerySeed> {
  return [[queryKeys.profile(locale), await getProfile(locale)]];
}

/** Precarga todo lo que pinta la portada, con las mismas claves que los hooks. */
export async function loadHomeSeed(locale: Locale): Promise<QuerySeed> {
  const api = apiFor(locale);
  const content = getFallbackContent(locale);
  const [profile, projects, skills, experience, architecture, certifications, education, blog] =
    await Promise.all([
      getProfile(locale),
      getProjects(locale),
      cached(`${locale}:skills`, api.skills, content.skills),
      cached(`${locale}:experience`, api.experience, content.experience),
      cached(`${locale}:architecture`, api.architecture, content.architecture),
      cached(`${locale}:certifications`, api.certifications, content.certifications),
      cached(`${locale}:education`, api.education, content.education),
      loadBlog(),
    ]);
  return [
    [queryKeys.profile(locale), profile],
    [queryKeys.projects(locale), projects],
    [queryKeys.skills(locale), skills],
    [queryKeys.experience(locale), experience],
    [queryKeys.architecture(locale), architecture],
    [queryKeys.certifications(locale), certifications],
    [queryKeys.education(locale), education],
    [queryKeys.latestPosts(), blog.posts.slice(0, LATEST_POSTS)],
  ];
}

export async function loadProject(locale: Locale, slug: string): Promise<Project | undefined> {
  return cached<Project | undefined>(
    `${locale}:project:${slug}`,
    () => apiFor(locale).project(slug),
    findFallbackProject(locale, slug),
  );
}

/** Catálogo completo (cacheado): la ficha de proyecto lo usa para "siguiente proyecto". */
export const loadProjects = (locale: Locale): Promise<Project[]> => getProjects(locale);

/** Los slugs no dependen del idioma: se leen del catálogo por defecto. */
export async function loadProjectSlugs(): Promise<string[]> {
  return (await getProjects(DEFAULT_LOCALE)).map((p) => p.slug);
}

export const BLOG_PAGE_SIZE = 9;
/** Artículos que muestra la portada (sección "Escritos"). */
export const LATEST_POSTS = 3;

export interface BlogInitial {
  posts: PostSummary[];
  hasNextPage: boolean;
  endCursor: string | null;
  /** true si la API no respondió y se muestran los artículos locales. */
  usingFallback: boolean;
}

export async function loadBlog(): Promise<BlogInitial> {
  const fallback: BlogInitial = {
    posts: getFallbackContent(DEFAULT_LOCALE).posts,
    hasNextPage: false,
    endCursor: null,
    usingFallback: true,
  };
  return cached<BlogInitial>(
    "blog",
    async () => {
      const conn = await fetchPosts(GRAPHQL_URL, { first: BLOG_PAGE_SIZE, after: null, tag: null });
      return {
        posts: conn.edges.map((e) => e.node),
        hasNextPage: conn.pageInfo.hasNextPage,
        endCursor: conn.pageInfo.endCursor,
        usingFallback: false,
      };
    },
    fallback,
  );
}

/** Para el sitemap: todos los slugs publicados (o los locales si la API cae). */
export async function loadPostSlugs(): Promise<string[]> {
  return cached(
    "post-slugs",
    async () => {
      const conn = await fetchPosts(GRAPHQL_URL, { first: 100, after: null, tag: null });
      return conn.edges.map((e) => e.node.slug);
    },
    getFallbackContent(DEFAULT_LOCALE).posts.map((p) => p.slug),
  );
}

/**
 * Un slug inexistente lanza en vez de devolver null: así no se cachea, y una
 * lluvia de slugs inventados no hace crecer la caché sin límite.
 */
export async function loadPost(slug: string): Promise<Post | undefined> {
  return cached<Post | undefined>(
    `post:${slug}`,
    async () => {
      const post = await fetchPost(GRAPHQL_URL, slug);
      if (!post) throw new Error(`post no encontrado: ${slug}`);
      return post;
    },
    findFallbackPost(DEFAULT_LOCALE, slug),
  );
}
