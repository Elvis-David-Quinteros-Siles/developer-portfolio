import { defineMessages } from "@/i18n/define";

/** Diagrama SVG de la plataforma: accesibilidad, nodos y flechas con texto. */
export const systemDiagram = defineMessages({
  es: {
    title: "Arquitectura de esta plataforma",
    description:
      "El cliente entra por Nginx, que enruta al gateway. El gateway aplica rate limiting y envía REST a la API Go y GraphQL a Django. El contacto viaja de Go a Django mediante una mutation interna, Django persiste en PostgreSQL y encola notificaciones en Redis para Celery.",
    caption:
      "Este mismo sitio: solo Nginx expone puerto; redes segmentadas edge / internal / data. Django es el único escritor del esquema (ADR-0003).",
    edges: {
      internalMutation: "mutation interna",
      queues: "colas",
    },
    nodes: {
      client: { title: "Cliente", subtitle: "navegador" },
      goApi: "REST · lectura",
      django: "GraphQL · escritor",
      postgres: "db portfolio",
      queue: "async jobs",
    },
  },
  en: {
    title: "Architecture of this platform",
    description:
      "The client comes in through Nginx, which routes to the gateway. The gateway applies rate limiting and sends REST to the Go API and GraphQL to Django. Contact messages travel from Go to Django through an internal mutation; Django persists to PostgreSQL and queues notifications in Redis for Celery.",
    caption:
      "This very site: only Nginx exposes a port; networks are segmented into edge / internal / data. Django is the only schema writer (ADR-0003).",
    edges: {
      internalMutation: "internal mutation",
      queues: "queues",
    },
    nodes: {
      client: { title: "Client", subtitle: "browser" },
      goApi: "REST · read",
      django: "GraphQL · writer",
      postgres: "portfolio db",
      queue: "async jobs",
    },
  },
});
