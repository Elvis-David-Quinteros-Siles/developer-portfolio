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
    read: "Leer",
    latest: "Último artículo",
    toc: "En este artículo",
    copyLink: (heading: string) => `Copiar enlace a «${heading}»`,
    authorRole: "Ingeniero de Software · IA aplicada y Backend",
    endTitle: "¿Tu equipo enfrenta un problema parecido?",
    endBody:
      "Cuéntame el contexto y te respondo con una propuesta concreta. O pregúntale a la IA del portafolio qué he construido.",
    endCta: "Hablemos",
    endAsk: "Preguntar a la IA",
    home: {
      eyebrow: "08 · escritos",
      title: "Notas desde producción",
      description:
        "Lo que aprendo construyendo y operando estos sistemas, con las decisiones y concesiones a la vista.",
      all: "Todos los artículos",
    },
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
    read: "Read",
    latest: "Latest article",
    toc: "In this article",
    copyLink: (heading: string) => `Copy link to “${heading}”`,
    authorRole: "Software Engineer · Applied AI & Backend",
    endTitle: "Is your team facing a similar problem?",
    endBody:
      "Tell me the context and I'll reply with a concrete proposal. Or ask the portfolio's AI what I've built.",
    endCta: "Let's talk",
    endAsk: "Ask the AI",
    home: {
      eyebrow: "08 · writing",
      title: "Notes from production",
      description:
        "What I learn building and running these systems, with the decisions and trade-offs in plain sight.",
      all: "All articles",
    },
    notFound: {
      title: "Article not found",
      body: (slug: string) => `The article “${slug}” doesn't exist or was unpublished.`,
      back: "Back to the blog",
    },
  },
});
