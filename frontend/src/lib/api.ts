import { DEFAULT_LOCALE, type Locale } from "@/i18n/config";
import type {
  ArchitectureTopic,
  Certification,
  ContactAccepted,
  ContactInput,
  Education,
  Envelope,
  Experience,
  ProblemDetails,
  Profile,
  Project,
  SkillCategory,
} from "@/types/api";

/**
 * Capa de acceso REST. En el navegador, SIEMPRE rutas relativas: nginx (edge)
 * enruta /api/ → gateway → go-api. Ver docs/CONTRACTS.md §2-3. El servidor de
 * Astro crea su propia instancia contra el gateway interno (lib/server-data.ts).
 */
const BROWSER_API_BASE = "/api/v1";
const DEFAULT_TIMEOUT_MS = 8000;

export class ApiError extends Error {
  readonly status: number;
  readonly problem: ProblemDetails | null;

  constructor(status: number, message: string, problem: ProblemDetails | null = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.problem = problem;
  }
}

async function request<T>(base: string, path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  try {
    const res = await fetch(`${base}${path}`, {
      headers: { Accept: "application/json", ...init?.headers },
      signal: controller.signal,
      ...init,
    });

    if (!res.ok) {
      let problem: ProblemDetails | null = null;
      try {
        problem = (await res.json()) as ProblemDetails;
      } catch {
        // cuerpo no-JSON: se conserva solo el status
      }
      throw new ApiError(res.status, problem?.detail ?? problem?.title ?? res.statusText, problem);
    }

    const envelope = (await res.json()) as Envelope<T>;
    return envelope.data;
  } finally {
    clearTimeout(timer);
  }
}

/** Añade la query string sin parámetros vacíos: withQuery("/p", { a: "1", b: undefined }) → "/p?a=1". */
function withQuery(path: string, params: Record<string, string | undefined>): string {
  const query = new URLSearchParams(
    Object.entries(params).filter((entry): entry is [string, string] => entry[1] !== undefined),
  ).toString();
  return query ? `${path}?${query}` : path;
}

/**
 * Cliente REST para un idioma. El contenido se pide con `?lang=`; el idioma
 * por defecto no lo envía, así sus URLs (y la caché del gateway) no cambian.
 */
export function createApi(base: string, locale: Locale = DEFAULT_LOCALE) {
  const lang = locale === DEFAULT_LOCALE ? undefined : locale;
  const get = <T>(path: string, params: Record<string, string | undefined> = {}) =>
    request<T>(base, withQuery(path, { ...params, lang }));

  return {
    profile: () => get<Profile>("/profile"),
    projects: (featured?: boolean) =>
      get<Project[]>("/projects", { featured: featured ? "true" : undefined }),
    project: (slug: string) => get<Project>(`/projects/${encodeURIComponent(slug)}`),
    skills: () => get<SkillCategory[]>("/skills"),
    experience: () => get<Experience[]>("/experience"),
    architecture: () => get<ArchitectureTopic[]>("/architecture"),
    certifications: () => get<Certification[]>("/certifications"),
    education: () => get<Education[]>("/education"),
    contact: (input: ContactInput) =>
      request<ContactAccepted>(base, "/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      }),
  };
}

export type Api = ReturnType<typeof createApi>;

const browserApis = new Map<Locale, Api>();

/** Cliente del navegador (rutas relativas) para un idioma, uno por idioma. */
export function browserApi(locale: Locale): Api {
  let client = browserApis.get(locale);
  if (!client) {
    client = createApi(BROWSER_API_BASE, locale);
    browserApis.set(locale, client);
  }
  return client;
}
