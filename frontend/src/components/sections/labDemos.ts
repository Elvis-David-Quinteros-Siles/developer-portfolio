import type { Messages } from "@/i18n/messages";

export type LabKey = keyof Messages["lab"]["items"];

/**
 * Demos del laboratorio, en orden. `id` es el ancla de cada una (/#holo,
 * /#anime…): abre su pestaña. Lo usan el laboratorio y la paleta de comandos.
 */
export const LAB_DEMOS: ReadonlyArray<{ key: LabKey; id: string; keywords: string }> = [
  { key: "aml", id: "aml-mlops", keywords: "aml agentes agents ia ai mlops llmops langgraph lavado triage" },
  { key: "holo", id: "holo", keywords: "holo ar realidad aumentada augmented reality 3d qr webar" },
  { key: "anime", id: "anime", keywords: "anime rag llm recomendador recommender embeddings chroma" },
  { key: "stocknova", id: "stocknova", keywords: "stocknova inventario inventory laravel vue ventas sales saas multiempresa siat facturacion invoicing" },
  { key: "blog", id: "blog-app", keywords: "blog django nextjs next posts editor" },
];
