/**
 * Datos para el render en servidor (solo se importa desde páginas .astro).
 *
 * El servidor de Astro llama al gateway por la red interna (sin pasar por el
 * nginx edge). Cada respuesta se cachea en memoria TTL_MS: así una ráfaga de
 * visitas no agota el rate limit del gateway, que ve todas estas peticiones
 * desde la misma IP. Si la API falla se sirve lo último bueno y, si no hay
 * nada, el contenido local de content/fallback.ts: la web nunca sale vacía.
 */
import {
  fallbackArchitectureTopics,
  fallbackCertifications,
  fallbackEducation,
  fallbackExperience,
  fallbackPosts,
  fallbackProfile,
  fallbackProjects,
  fallbackSkillCategories,
  findFallbackPost,
  findFallbackProject,
} from "@/content/fallback";
import { fetchPost, fetchPosts } from "@/features/blog/graphql";
import { createApi } from "@/lib/api";
import type { QuerySeed } from "@/lib/queryClient";
import type { Post, PostSummary, Project } from "@/types/api";

const INTERNAL_URL = (process.env.API_INTERNAL_URL ?? "http://gateway:8080").replace(/\/$/, "");
const GRAPHQL_URL = `${INTERNAL_URL}/graphql`;
const api = createApi(`${INTERNAL_URL}/api/v1`);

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

const getProfile = () => cached("profile", api.profile, fallbackProfile);
const getProjects = () => cached("projects", () => api.projects(), fallbackProjects);

/** Semilla mínima de todas las páginas: el Footer necesita el perfil. */
export async function loadLayoutSeed(): Promise<QuerySeed> {
  return [[["profile"], await getProfile()]];
}

/** Las claves coinciden con las de hooks/usePortfolioData.ts. */
export async function loadHomeSeed(): Promise<QuerySeed> {
  const [profile, projects, skills, experience, architecture, certifications, education] =
    await Promise.all([
      getProfile(),
      getProjects(),
      cached("skills", api.skills, fallbackSkillCategories),
      cached("experience", api.experience, fallbackExperience),
      cached("architecture", api.architecture, fallbackArchitectureTopics),
      cached("certifications", api.certifications, fallbackCertifications),
      cached("education", api.education, fallbackEducation),
    ]);
  return [
    [["profile"], profile],
    [["projects", { featured: false }], projects],
    [["skills"], skills],
    [["experience"], experience],
    [["architecture"], architecture],
    [["certifications"], certifications],
    [["education"], education],
  ];
}

export async function loadProject(slug: string): Promise<Project | undefined> {
  return cached<Project | undefined>(
    `project:${slug}`,
    () => api.project(slug),
    findFallbackProject(slug),
  );
}

export async function loadProjectSlugs(): Promise<string[]> {
  return (await getProjects()).map((p) => p.slug);
}

export const BLOG_PAGE_SIZE = 9;

export interface BlogInitial {
  posts: PostSummary[];
  hasNextPage: boolean;
  endCursor: string | null;
  /** true si la API no respondió y se muestran los artículos locales. */
  usingFallback: boolean;
}

export async function loadBlog(): Promise<BlogInitial> {
  const fallback: BlogInitial = {
    posts: fallbackPosts,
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
    fallbackPosts.map((p) => p.slug),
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
    findFallbackPost(slug),
  );
}
