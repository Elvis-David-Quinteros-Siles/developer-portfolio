import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

const MONTHS_ES = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
] as const;

/** "2023-04-01" → "abr 2023". Devuelve "Actualidad" si es null. */
export function formatMonth(date: string | null): string {
  if (!date) return "Actualidad";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return `${MONTHS_ES[d.getUTCMonth()] ?? ""} ${d.getUTCFullYear()}`;
}

/** "2024-05-12T..." → "12 may 2024". */
export function formatDate(date: string): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return `${d.getUTCDate()} ${MONTHS_ES[d.getUTCMonth()] ?? ""} ${d.getUTCFullYear()}`;
}

/**
 * Archivos que existen en public/showcase (los genera scripts/generate-showcase.mjs; mantener
 * en sincronía con su SLUGS). Pedir uno que no existe da un 404 por tarjeta en la consola.
 */
const SHOWCASE_FILES = new Set([
  "portfolio-microservices",
  "clean-architecture",
  "ddd",
  "hexagonal",
  "cqrs",
  "event-driven",
  "microservices",
  "docker",
  "kubernetes",
  "cicd",
  "observability",
  "backend",
  "frontend",
  "databases",
  "cloud",
  "devops",
  "architecture",
]);

/** Slugs sin imagen propia que comparten una existente (categorías de skills, temas). */
const SHOWCASE_ALIASES: Record<string, string> = {
  "backend-apis": "backend",
  "datos-mensajeria": "databases",
  "devops-cloud": "devops",
  "arquitectura-metodologias": "architecture",
  "observabilidad-calidad": "observability",
  "kubernetes-cicd": "kubernetes",
};

/**
 * Imagen local por slug, o "" si no hay archivo: la tarjeta muestra entonces su placeholder
 * (gradiente + iniciales) sin hacer una petición que termina en 404.
 */
export function showcaseImage(slug: string): string {
  const file = SHOWCASE_ALIASES[slug] ?? slug;
  return SHOWCASE_FILES.has(file) ? `/showcase/${file}.webp` : "";
}

/** Iniciales para covers placeholder: "Event-Driven Orders" → "EO". */
export function initials(text: string): string {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => (w[0] ?? "").toUpperCase())
    .join("");
}

/** Markdown corto → texto plano para teasers: quita encabezados y marcas de formato. */
export function markdownToPlain(md: string): string {
  return md
    .replace(/^#{1,6}\s+.*$/gm, "")
    .replace(/(\*\*|__|\*|_|`)(.+?)\1/g, "$2")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}
