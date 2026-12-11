import type { AskSource } from "@/features/assistant/stream";

/** Prefijo de los enlaces internos que el render convierte en chips de cita. */
export const CITE_PREFIX = "#cite-";

const ID = String.raw`(?:[PE]\d{1,2}|[ASCD])`;

/**
 * Normaliza las citas del modelo ([P2], 【P2】, [ P2 ], ([P2]), (P2)) a enlaces
 * Markdown `[P2](#cite-P2)` y devuelve el orden de aparición, que da el número
 * de cada fuente. Solo se enlazan ids que existen en `sources`: un id inventado
 * se elimina en vez de mostrarse como si tuviera respaldo.
 */
export function linkCitations(
  text: string,
  sources: AskSource[],
  { streaming = false } = {},
): { markdown: string; order: string[] } {
  const known = new Set(sources.map((s) => s.id));
  const order: string[] = [];
  const mark = (id: string) => {
    if (!known.has(id)) return "";
    if (!order.includes(id)) order.push(id);
    return `⟦${id}⟧`;
  };

  let out = text
    // Corchetes ASCII o de ancho completo, con o sin espacios
    .replace(new RegExp(String.raw`[\[【]\s*(${ID})\s*[\]】]`, "g"), (_, id: string) => mark(id))
    // Ids sueltos entre paréntesis: (P2) o (P2, E1)
    .replace(new RegExp(String.raw`\(\s*(${ID}(?:\s*[,;]\s*${ID})*)\s*\)`, "g"), (_, ids: string) =>
      ids
        .split(/[,;]/)
        .map((id) => mark(id.trim()))
        .join(""),
    )
    // Paréntesis que solo envolvían citas ya marcadas: "([P2])"
    .replace(/\(\s*((?:⟦[^⟧]+⟧\s*)+)\)/g, "$1");

  // Mientras llega el texto, ocultar una cita a medio escribir ("[P", "【E1")
  if (streaming) out = out.replace(/[[【][A-Z]?\d{0,2}$/, "");

  const markdown = out.replace(/\s*⟦([^⟧]+)⟧/g, (_, id: string) => ` [${id}](${CITE_PREFIX}${id})`);
  return { markdown, order };
}

/** URL de una fuente: la ficha del proyecto o la sección de la portada. */
export function sourceHref(source: AskSource, href: (path: string) => string): string {
  return source.kind === "project" ? href(`/projects/${source.ref}`) : href(`/#${source.ref}`);
}
