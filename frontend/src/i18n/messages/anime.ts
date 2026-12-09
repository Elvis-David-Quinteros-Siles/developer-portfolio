import { defineMessages } from "@/i18n/define";

/** Sección «Anime Recommender: RAG en producción». */
export const anime = defineMessages({
  es: {
    ariaLabel: "Demo de recomendador con LLM",
    eyebrow: "lab · llmops",
    title: "Anime Recommender: RAG en producción",
    description:
      "Pídele una recomendación como se la pedirías a un amigo. Combina búsqueda semántica sobre un catálogo de anime con un LLM que razona sobre los resultados, todo contenerizado y desplegado detrás de Nginx.",
    howItWorks: "cómo funciona",
    steps: {
      ask: "Describes en lenguaje natural qué te apetece ver, en español o inglés.",
      search: "Tu consulta se convierte en embeddings y se buscan los animes más parecidos en ChromaDB.",
      context: "Esos títulos, con su sinopsis y géneros, se pasan como contexto al modelo.",
      answer: "El LLM (Groq) elige tres y explica por qué encajan contigo, sin inventar títulos.",
    },
    tryWith: "pruébalo con",
    examples: [
      "anime ligero con ambientación escolar",
      "dark fantasy with strong action",
      "algo emotivo sobre música y amistad",
    ],
    coldStart: "La primera consulta puede tardar unos segundos mientras el modelo de embeddings se carga.",
    openDemo: "Abrir demo",
    viewCode: "Ver código",
  },
  en: {
    ariaLabel: "LLM recommender demo",
    eyebrow: "lab · llmops",
    title: "Anime Recommender: RAG in production",
    description:
      "Ask it for a recommendation the way you'd ask a friend. It combines semantic search over an anime catalog with an LLM that reasons about the results, all containerized and deployed behind Nginx.",
    howItWorks: "how it works",
    steps: {
      ask: "You describe what you feel like watching in plain language, in English or Spanish.",
      search: "Your query is turned into embeddings and the closest anime are retrieved from ChromaDB.",
      context: "Those titles, with their synopsis and genres, are passed to the model as context.",
      answer: "The LLM (Groq) picks three and explains why they suit you, without making up titles.",
    },
    tryWith: "try it with",
    // Mezcla de idiomas a propósito: la demo entiende ambos
    examples: [
      "light-hearted anime with a school setting",
      "dark fantasy with strong action",
      "algo emotivo sobre música y amistad",
    ],
    coldStart: "The first query may take a few seconds while the embedding model loads.",
    openDemo: "Open demo",
    viewCode: "View code",
  },
});
