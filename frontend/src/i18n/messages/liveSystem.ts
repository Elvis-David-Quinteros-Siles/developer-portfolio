import { defineMessages } from "@/i18n/define";

/**
 * "Sistema vivo": el mapa de esta plataforma con su estado medido en tiempo
 * real desde el navegador del visitante, y el recorrido nodo a nodo.
 * Solo se afirma "en vivo" lo que de verdad se mide (ver features/live-system).
 */
export const liveSystem = defineMessages({
  es: {
    live: "en vivo",
    checking: "midiendo…",
    offline: "sin conexión",
    verified: (up: number, total: number) => `${up}/${total} verificados`,
    roundTrip: "ida y vuelta",
    yourRequest: "Tu petición",
    yourRequestHint: "recorrió nginx → gateway → Go → Postgres",
    checkedAgo: (s: number) => (s < 2 ? "ahora mismo" : `hace ${s} s`),
    statusSummary: (up: number, total: number, ms: string) =>
      `Estado del sistema: ${up} de ${total} servicios verificados en vivo; ida y vuelta de tu petición ${ms}.`,
    mapLabel: "Mapa en vivo de la arquitectura de este sitio",
    boot: {
      connecting: "conectando con la plataforma",
      ready: (up: number, total: number, ms: string) => `${up}/${total} servicios operativos · ${ms}`,
      degraded: (up: number, total: number) => `${up}/${total} servicios responden · entrando igualmente`,
      welcome: "bienvenido",
      skip: "saltar",
    },
    explore: "Recorrer el sistema",
    states: {
      up: "operativo",
      down: "caído",
      unmeasured: "asíncrono · no medido",
    },
    nodes: {
      client: { name: "Tú", tech: "navegador" },
      nginx: { name: "nginx", tech: "borde" },
      gateway: { name: "gateway", tech: "Go" },
      goApi: { name: "go-api", tech: "Go · REST" },
      graphql: { name: "graphql", tech: "Django" },
      postgres: { name: "postgres", tech: "PostgreSQL 16" },
      redis: { name: "redis", tech: "colas · límites" },
      celery: { name: "celery", tech: "worker" },
    },
    tour: {
      ariaLabel: "Recorrido por el sistema",
      play: "Reproducir recorrido",
      pause: "Pausar recorrido",
      listAriaLabel: "Servicios de la plataforma",
      eyebrow: "01 · el sistema por dentro",
      title: "Estás navegando dentro de mi trabajo",
      description:
        "Este portafolio no es una plantilla: es una plataforma de 8 servicios en producción. Elige un servicio y mira lo que acaba de pasar con tu visita.",
      proves: "Lo que demuestra",
      measured: "Medido ahora",
      steps: {
        client: {
          title: "Tu navegador mide el sistema",
          text: "Cada 20 segundos esta página hace una petición real que atraviesa toda la plataforma y cronometra la respuesta. Los números que ves no son decoración.",
          proves: "Observabilidad de cara al usuario, no solo en el servidor.",
        },
        nginx: {
          title: "nginx: la única puerta",
          text: "Es el único servicio con puerto expuesto. Añade cabeceras de seguridad y separa el tráfico en redes edge, internal y data: el resto no es accesible desde fuera.",
          proves: "Superficie de ataque mínima y redes segmentadas.",
        },
        gateway: {
          title: "Gateway propio en Go",
          text: "Escrito desde cero con la librería estándar: enruta REST y GraphQL, limita peticiones por IP en Redis, valida JWT de administración en el borde y propaga un X-Request-ID.",
          proves: "Políticas transversales en un solo lugar; backends simples.",
        },
        goApi: {
          title: "API REST de lectura en Go",
          text: "Gin y pgx con Clean Architecture: dominio, casos de uso y adaptadores. Errores RFC 7807, contrato OpenAPI y contenido por idioma con ?lang=.",
          proves: "Arquitectura limpia y contratos explícitos.",
        },
        graphql: {
          title: "Django + GraphQL: el único escritor",
          text: "Strawberry sobre Django 5. Es el dueño del esquema y de las migraciones (ADR-0003), sirve el blog y el panel de administración, y recibe el contacto por una mutation interna.",
          proves: "Responsabilidades separadas: un servicio escribe, otro lee.",
        },
        postgres: {
          title: "PostgreSQL",
          text: "Una sola fuente de verdad, en una red de datos aislada. Las traducciones viven en columnas JSONB: añadir un idioma no requiere migraciones.",
          proves: "Modelado de datos pensado para crecer.",
        },
        redis: {
          title: "Redis y Celery: lo asíncrono",
          text: "Redis guarda los contadores del rate limit y la cola de tareas. Celery envía las notificaciones del formulario sin que tengas que esperar. No se mide en vivo porque no está en el camino de tu petición.",
          proves: "Trabajo pesado fuera del ciclo petición-respuesta.",
        },
      },
    },
  },
  en: {
    live: "live",
    checking: "measuring…",
    offline: "offline",
    verified: (up: number, total: number) => `${up}/${total} verified`,
    roundTrip: "round trip",
    yourRequest: "Your request",
    yourRequestHint: "went through nginx → gateway → Go → Postgres",
    checkedAgo: (s: number) => (s < 2 ? "just now" : `${s}s ago`),
    statusSummary: (up: number, total: number, ms: string) =>
      `System status: ${up} of ${total} services verified live; your request's round trip was ${ms}.`,
    mapLabel: "Live map of this site's architecture",
    boot: {
      connecting: "connecting to the platform",
      ready: (up: number, total: number, ms: string) => `${up}/${total} services operational · ${ms}`,
      degraded: (up: number, total: number) => `${up}/${total} services responding · entering anyway`,
      welcome: "welcome",
      skip: "skip",
    },
    explore: "Explore the system",
    states: {
      up: "operational",
      down: "down",
      unmeasured: "async · not measured",
    },
    nodes: {
      client: { name: "You", tech: "browser" },
      nginx: { name: "nginx", tech: "edge" },
      gateway: { name: "gateway", tech: "Go" },
      goApi: { name: "go-api", tech: "Go · REST" },
      graphql: { name: "graphql", tech: "Django" },
      postgres: { name: "postgres", tech: "PostgreSQL 16" },
      redis: { name: "redis", tech: "queues · limits" },
      celery: { name: "celery", tech: "worker" },
    },
    tour: {
      ariaLabel: "System tour",
      play: "Play tour",
      pause: "Pause tour",
      listAriaLabel: "Platform services",
      eyebrow: "01 · the system inside",
      title: "You're browsing inside my work",
      description:
        "This portfolio isn't a template: it's an 8-service platform running in production. Pick a service and see what just happened during your visit.",
      proves: "What it proves",
      measured: "Measured now",
      steps: {
        client: {
          title: "Your browser measures the system",
          text: "Every 20 seconds this page makes a real request that crosses the whole platform and times the response. The numbers you see are not decoration.",
          proves: "User-facing observability, not just server-side.",
        },
        nginx: {
          title: "nginx: the only door",
          text: "It's the only service with an exposed port. It adds security headers and splits traffic into edge, internal and data networks: nothing else is reachable from outside.",
          proves: "Minimal attack surface and segmented networks.",
        },
        gateway: {
          title: "A custom gateway in Go",
          text: "Written from scratch on the standard library: it routes REST and GraphQL, rate-limits per IP in Redis, validates admin JWTs at the edge and propagates an X-Request-ID.",
          proves: "Cross-cutting policies in one place; simple backends.",
        },
        goApi: {
          title: "Read-only REST API in Go",
          text: "Gin and pgx with Clean Architecture: domain, use cases and adapters. RFC 7807 errors, an OpenAPI contract and per-language content with ?lang=.",
          proves: "Clean architecture and explicit contracts.",
        },
        graphql: {
          title: "Django + GraphQL: the only writer",
          text: "Strawberry on Django 5. It owns the schema and migrations (ADR-0003), serves the blog and the admin panel, and receives contact messages through an internal mutation.",
          proves: "Separated responsibilities: one service writes, another reads.",
        },
        postgres: {
          title: "PostgreSQL",
          text: "A single source of truth on an isolated data network. Translations live in JSONB columns: adding a language needs no migrations.",
          proves: "Data modeling built to grow.",
        },
        redis: {
          title: "Redis and Celery: the async side",
          text: "Redis holds the rate-limit counters and the task queue. Celery sends contact-form notifications without making you wait. It isn't measured live because it's not on your request's path.",
          proves: "Heavy work kept out of the request-response cycle.",
        },
      },
    },
  },
});
