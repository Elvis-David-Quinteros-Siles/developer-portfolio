import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import type { PostSummary } from "@/types/api";

/** FNV-1a: el mismo slug produce siempre la misma portada (servidor y cliente). */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Generador pseudoaleatorio determinista (mulberry32). */
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Node {
  x: number;
  y: number;
  r: number;
}

/**
 * Topología del artículo: nodos en una rejilla suelta, cada uno unido a su
 * vecino más cercano anterior. Parece un diagrama de servicios (que es de lo
 * que trata el blog) y es distinto para cada slug.
 */
function topology(slug: string, cols: number, rows: number) {
  const next = rng(hash(slug));
  const nodes: Node[] = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      if (next() < 0.3) continue;
      nodes.push({
        x: 60 + c * 70 + (next() - 0.5) * 34,
        y: 42 + r * 58 + (next() - 0.5) * 26,
        r: next() < 0.2 ? 5 : 3,
      });
    }
  }
  const edges: Array<[Node, Node]> = [];
  nodes.forEach((n, i) => {
    let best: Node | undefined;
    let bestD = Infinity;
    for (const other of nodes.slice(0, i)) {
      const d = Math.hypot(other.x - n.x, other.y - n.y);
      if (d < bestD) {
        bestD = d;
        best = other;
      }
    }
    if (best) edges.push([best, n]);
  });
  // Un "camino caliente" resaltado: de la primera a la última conexión
  const hot = edges.length > 2 ? Math.floor(next() * (edges.length - 2)) : 0;
  const glowX = 20 + next() * 60;
  return { nodes, edges, hot, glowX, width: 120 + (cols - 1) * 70, height: 84 + (rows - 1) * 58 };
}

/**
 * Portada generativa de un artículo sin imagen propia: rejilla de plano,
 * una topología única por slug, el tag principal y la duración. Decorativa:
 * el título y el resumen ya los lee la tarjeta.
 */
export function PostCover({
  post,
  className,
  size = "md",
  panorama = false,
}: {
  post: Pick<PostSummary, "slug" | "tags" | "readingMinutes">;
  className?: string;
  size?: "md" | "lg";
  /** Formato muy ancho (cabecera del artículo): más columnas de nodos. */
  panorama?: boolean;
}) {
  // En panorámico, más columnas en vez de nodos más grandes
  const { nodes, edges, hot, glowX, width, height } = panorama
    ? topology(post.slug, 12, 4)
    : topology(post.slug, 5, 3);
  const tag = post.tags[0];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "post-cover relative isolate overflow-hidden bg-sunken",
        className,
      )}
      style={{ "--glow-x": `${glowX}%` } as CSSProperties}
    >
      <div className="bg-blueprint absolute inset-0 [mask-image:none]" />
      <div className="post-cover-glow absolute inset-0 -z-0" />
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <defs>
          <linearGradient id={`pc-${post.slug}`} x1="0" x2="1">
            <stop offset="0" stopColor="var(--color-violet)" />
            <stop offset="1" stopColor="var(--color-accent2)" />
          </linearGradient>
        </defs>
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={i === hot || i === hot + 1 ? `url(#pc-${post.slug})` : "currentColor"}
            strokeWidth={i === hot || i === hot + 1 ? 1.6 : 1}
            strokeDasharray={i === hot || i === hot + 1 ? undefined : "3 4"}
            className={i === hot || i === hot + 1 ? "post-cover-flow" : "text-line-strong"}
          />
        ))}
        {nodes.map((n, i) => (
          <g key={i}>
            {n.r > 3 && (
              <circle cx={n.x} cy={n.y} r={n.r + 6} fill="var(--color-accent)" opacity="0.12" />
            )}
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={n.r > 3 ? "var(--color-accent)" : "var(--color-bg)"}
              stroke={n.r > 3 ? "none" : "var(--color-accent2)"}
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-sunken/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">
        {tag && (
          <span
            className={cn(
              "font-display normal-case tracking-tight text-ink/90",
              size === "lg" ? "text-4xl sm:text-5xl" : "text-3xl",
            )}
          >
            #{tag}
          </span>
        )}
        <span className="shrink-0 pb-1">{post.readingMinutes} min</span>
      </div>
    </div>
  );
}
