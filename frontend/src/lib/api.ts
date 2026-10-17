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

export function createApi(base: string) {
  return {
    profile: () => request<Profile>(base, "/profile"),
    projects: (featured?: boolean) =>
      request<Project[]>(base, `/projects${featured ? "?featured=true" : ""}`),
    project: (slug: string) => request<Project>(base, `/projects/${encodeURIComponent(slug)}`),
    skills: () => request<SkillCategory[]>(base, "/skills"),
    experience: () => request<Experience[]>(base, "/experience"),
    architecture: () => request<ArchitectureTopic[]>(base, "/architecture"),
    certifications: () => request<Certification[]>(base, "/certifications"),
    education: () => request<Education[]>(base, "/education"),
    contact: (input: ContactInput) =>
      request<ContactAccepted>(base, "/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      }),
  };
}

export const api = createApi(BROWSER_API_BASE);
