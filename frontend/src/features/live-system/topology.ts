/**
 * Topología de esta plataforma (docker-compose.yml). Única fuente de verdad
 * para el mapa, la sonda y el recorrido: posiciones en % del lienzo para que
 * el mismo diseño funcione en la tarjeta del hero, en el recorrido a pantalla
 * completa y en móvil sin reescalar el texto.
 */
export const NODE_IDS = [
  "client",
  "nginx",
  "gateway",
  "goApi",
  "graphql",
  "postgres",
  "redis",
  "celery",
] as const;

export type NodeId = (typeof NODE_IDS)[number];

export interface Point {
  x: number;
  y: number;
}

export const NODE_POSITIONS: Record<NodeId, Point> = {
  client: { x: 14, y: 11 },
  nginx: { x: 50, y: 11 },
  gateway: { x: 86, y: 11 },
  graphql: { x: 28, y: 38 },
  goApi: { x: 72, y: 38 },
  postgres: { x: 50, y: 65 },
  redis: { x: 16, y: 65 },
  celery: { x: 16, y: 90 },
};

export interface Edge {
  from: NodeId;
  to: NodeId;
  /** Flujo asíncrono o interno: se dibuja más tenue. */
  secondary?: boolean;
}

export const EDGES: readonly Edge[] = [
  { from: "client", to: "nginx" },
  { from: "nginx", to: "gateway" },
  { from: "gateway", to: "goApi" },
  { from: "gateway", to: "graphql" },
  { from: "goApi", to: "postgres" },
  { from: "graphql", to: "postgres" },
  { from: "goApi", to: "graphql", secondary: true },
  { from: "graphql", to: "redis", secondary: true },
  { from: "redis", to: "celery", secondary: true },
];

/** Caminos reales que recorre la sonda del navegador. */
export const REST_PATH: readonly NodeId[] = ["client", "nginx", "gateway", "goApi", "postgres"];
export const GRAPHQL_PATH: readonly NodeId[] = ["client", "nginx", "gateway", "graphql"];

/** Nodos que la sonda puede verificar; redis y celery quedan fuera del camino. */
export const MEASURED_NODES: readonly NodeId[] = [
  "client",
  "nginx",
  "gateway",
  "goApi",
  "graphql",
  "postgres",
];

/** Orden del recorrido (redis agrupa la parte asíncrona con celery). */
export const TOUR_STEPS = ["client", "nginx", "gateway", "goApi", "graphql", "postgres", "redis"] as const;
export type TourStep = (typeof TOUR_STEPS)[number];
