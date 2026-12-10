import { MEASURED_NODES, NODE_IDS, type NodeId } from "@/features/live-system/topology";

export type NodeState = "up" | "down" | "unmeasured";

export interface SystemProbe {
  nodes: Record<NodeId, NodeState>;
  /** Ida y vuelta de la petición REST medida en el navegador (ms). */
  roundTripMs: number | null;
  /** Tiempo dentro de go-api según el propio servidor (ms). */
  serverMs: number | null;
  /** Ping a PostgreSQL desde go-api (ms). */
  dbMs: number | null;
  /** Ida y vuelta de la consulta GraphQL mínima (ms). */
  graphqlMs: number | null;
  checkedAt: number;
}

interface StatusPayload {
  data?: {
    services?: Record<string, { status?: string; latency_ms?: number }>;
    server_ms?: number;
  };
}

const TIMEOUT_MS = 6000;

async function timed(input: string, init?: RequestInit) {
  const start = performance.now();
  try {
    const res = await fetch(input, {
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      ...init,
    });
    return { res, ms: performance.now() - start };
  } catch {
    return { res: null, ms: null };
  }
}

/**
 * Sonda real desde el navegador: una petición REST (nginx → gateway →
 * go-api → Postgres) y una GraphQL mínima (nginx → gateway → Django), en
 * paralelo. Solo se marca "up" lo que la respuesta demuestra; redis y celery
 * no están en el camino y quedan como "unmeasured".
 */
export async function probeSystem(): Promise<SystemProbe> {
  const [rest, gql] = await Promise.all([
    timed("/api/v1/status", { headers: { Accept: "application/json" } }),
    timed("/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ query: "{ __typename }" }),
    }),
  ]);

  const nodes = Object.fromEntries(
    NODE_IDS.map((id) => [id, MEASURED_NODES.includes(id) ? "down" : "unmeasured"]),
  ) as Record<NodeId, NodeState>;
  nodes.client = "up";

  let serverMs: number | null = null;
  let dbMs: number | null = null;

  // Cualquier respuesta HTTP demuestra que nginx contestó.
  if (rest.res || gql.res) nodes.nginx = "up";

  if (rest.res?.ok) {
    nodes.gateway = "up";
    nodes.goApi = "up";
    try {
      const body = (await rest.res.json()) as StatusPayload;
      const pg = body.data?.services?.postgres;
      nodes.postgres = pg?.status === "up" ? "up" : "down";
      dbMs = pg?.latency_ms ?? null;
      serverMs = body.data?.server_ms ?? null;
    } catch {
      nodes.postgres = "down";
    }
  }

  if (gql.res?.ok) {
    nodes.gateway = "up";
    nodes.graphql = "up";
  }

  return {
    nodes,
    roundTripMs: rest.res?.ok ? rest.ms : null,
    serverMs,
    dbMs,
    graphqlMs: gql.res?.ok ? gql.ms : null,
    checkedAt: Date.now(),
  };
}

/** "42 ms" / "0.8 ms"; los valores pequeños conservan un decimal. */
export function formatMs(ms: number | null | undefined): string {
  if (ms == null) return "—";
  return ms < 10 ? `${ms.toFixed(1)} ms` : `${Math.round(ms)} ms`;
}

export function countUp(nodes: Record<NodeId, NodeState>): number {
  return MEASURED_NODES.filter((id) => nodes[id] === "up").length;
}
