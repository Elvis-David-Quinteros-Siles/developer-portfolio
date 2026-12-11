import { motion } from "framer-motion";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { formatMs, type NodeState, type SystemProbe } from "@/features/live-system/probe";
import {
  EDGES,
  GRAPHQL_PATH,
  NODE_IDS,
  NODE_POSITIONS,
  REST_PATH,
  type NodeId,
} from "@/features/live-system/topology";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

interface SystemMapProps {
  probe?: SystemProbe;
  /** Nodo enfocado por el recorrido: se ilumina y el resto se atenúa. */
  focus?: NodeId | null;
  className?: string;
}

/** Latencia medida que corresponde a cada nodo (si la hay). */
function nodeMetric(id: NodeId, probe?: SystemProbe): number | null {
  if (!probe) return null;
  switch (id) {
    case "client":
      return probe.roundTripMs;
    case "goApi":
      return probe.serverMs;
    case "graphql":
      return probe.graphqlMs;
    case "postgres":
      return probe.dbMs;
    default:
      return null;
  }
}

const DOT: Record<NodeState | "checking", string> = {
  up: "bg-success",
  down: "bg-danger",
  unmeasured: "border border-faint bg-transparent",
  checking: "bg-accent",
};

/**
 * Mapa vivo de la plataforma. Capa SVG (viewBox 0–100, trazo sin escalar)
 * para las conexiones y nodos HTML posicionados en %, así el texto se lee
 * igual en la tarjeta del hero que en el recorrido a pantalla completa.
 * Visual: para lectores de pantalla el estado se anuncia aparte (role=status).
 */
export function SystemMap({ probe, focus = null, className }: SystemMapProps) {
  const { t } = useI18n();
  const m = t.liveSystem;
  const reduced = useReducedMotion();

  const isLit = (a: NodeId, b?: NodeId) =>
    focus === null || a === focus || (b !== undefined && b === focus);

  return (
    <div aria-hidden="true" className={cn("relative size-full select-none", className)}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        {EDGES.map(({ from, to, secondary }) => {
          const a = NODE_POSITIONS[from];
          const b = NODE_POSITIONS[to];
          const lit = isLit(from, to);
          return (
            <line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              vectorEffect="non-scaling-stroke"
              strokeWidth={secondary ? 1 : 1.5}
              strokeDasharray={secondary ? "3 5" : "6 6"}
              stroke={
                secondary ? "rgb(var(--accent2-rgb) / 0.4)" : "rgb(var(--accent-rgb) / 0.55)"
              }
              className={cn(
                "transition-opacity duration-500",
                !reduced && !secondary && "animate-flow",
                lit ? "opacity-100" : "opacity-15",
              )}
            />
          );
        })}
      </svg>

      {/* Paquetes: uno por medición real, por el camino que recorrió */}
      {!reduced && probe && (
        <>
          <Packet key={`rest-${probe.checkedAt}`} path={REST_PATH} tone="accent" />
          <Packet key={`gql-${probe.checkedAt}`} path={GRAPHQL_PATH} tone="accent2" delay={0.15} />
        </>
      )}

      {NODE_IDS.map((id) => {
        const pos = NODE_POSITIONS[id];
        const state: NodeState | "checking" = probe ? probe.nodes[id] : id === "client" ? "up" : "checking";
        const metric = nodeMetric(id, probe);
        const focused = focus === id || (focus === "redis" && id === "celery");
        const dimmed = focus !== null && !focused;
        return (
          <div
            key={id}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 transition-[opacity,transform] duration-500",
              dimmed && "opacity-35",
              focused && "z-10 scale-110",
            )}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          >
            <div
              className={cn(
                "min-w-[5.5rem] rounded-xl border bg-surface/95 px-3 py-2 shadow-[0_10px_30px_-12px_rgb(var(--shadow-rgb)/var(--shadow-alpha))] backdrop-blur sm:min-w-[7rem]",
                focused
                  ? "border-accent shadow-[0_0_0_1px_rgb(var(--accent-rgb)/0.6),0_0_40px_-6px_rgb(var(--accent-rgb)/0.6)]"
                  : id === "client"
                    ? "border-accent/50"
                    : "border-line-strong",
              )}
            >
              <p className="flex items-center gap-1.5 font-mono text-[0.7rem] font-semibold text-ink sm:text-xs">
                <span className="relative flex size-1.5 shrink-0">
                  {state === "up" && !reduced && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/70" />
                  )}
                  {state === "checking" && !reduced && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/70" />
                  )}
                  <span className={cn("relative inline-flex size-1.5 rounded-full", DOT[state])} />
                </span>
                {m.nodes[id].name}
              </p>
              <p className="mt-0.5 truncate font-mono text-[0.6rem] text-faint sm:text-[0.65rem]">
                {m.nodes[id].tech}
              </p>
              {metric !== null && (
                <p className="mt-0.5 font-mono text-[0.65rem] font-semibold text-accent sm:text-[0.7rem]">
                  {formatMs(metric)}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Punto luminoso que recorre un camino de nodos (en % del lienzo). */
function Packet({
  path,
  tone,
  delay = 0,
}: {
  path: readonly NodeId[];
  tone: "accent" | "accent2";
  delay?: number;
}) {
  const left = path.map((id) => `${NODE_POSITIONS[id].x}%`);
  const top = path.map((id) => `${NODE_POSITIONS[id].y}%`);
  const color =
    tone === "accent"
      ? "bg-accent shadow-[0_0_14px_4px_rgb(var(--accent-rgb)/0.7)]"
      : "bg-accent2 shadow-[0_0_14px_4px_rgb(var(--accent2-rgb)/0.7)]";

  return (
    <motion.span
      className={cn("absolute z-20 -ml-1 -mt-1 size-2 rounded-full", color)}
      initial={{ left: left[0], top: top[0], opacity: 0 }}
      animate={{ left, top, opacity: [0, 1, ...Array(Math.max(0, path.length - 3)).fill(1), 0] }}
      transition={{ duration: 0.45 * path.length, delay, ease: "easeInOut" }}
    />
  );
}
