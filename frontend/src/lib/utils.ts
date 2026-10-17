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
 * Imagen de prueba local por slug (public/showcase, ver scripts/generate-showcase.mjs).
 * Los consumidores deben tener fallback `onError` por si el archivo no existe.
 */
export function showcaseImage(slug: string): string {
  return `/showcase/${slug}.webp`;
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
