import { defineMessages } from "@/i18n/define";

/** Listado del blog, artículo y tarjeta de artículo. */
export const blog = defineMessages({
  es: {
    eyebrow: "~/blog",
    title: "Blog técnico",
    description:
      "Notas de ingeniería: arquitectura, backend y operaciones. Escritas desde producción, no desde la teoría.",
    allTags: "todos",
    empty: (tag: string | null) =>
      `// no hay artículos ${tag ? `con el tag #${tag}` : "publicados"} todavía`,
    loading: "Cargando…",
    loadMore: "Cargar más artículos",
    readingTime: (minutes: number) => `${minutes} min de lectura`,
    readArticle: (title: string) => `Leer el artículo ${title}`,
    back: "Blog",
    notFound: {
      title: "Artículo no encontrado",
      body: (slug: string) => `El artículo «${slug}» no existe o fue despublicado.`,
      back: "Volver al blog",
    },
  },
  en: {
    eyebrow: "~/blog",
    title: "Tech blog",
    description:
      "Engineering notes: architecture, backend and operations. Written from production, not from theory.",
    allTags: "all",
    empty: (tag: string | null) =>
      `// no articles ${tag ? `tagged #${tag}` : "published"} yet`,
    loading: "Loading…",
    loadMore: "Load more articles",
    readingTime: (minutes: number) => `${minutes} min read`,
    readArticle: (title: string) => `Read the article ${title}`,
    back: "Blog",
    notFound: {
      title: "Article not found",
      body: (slug: string) => `The article “${slug}” doesn't exist or was unpublished.`,
      back: "Back to the blog",
    },
  },
});
