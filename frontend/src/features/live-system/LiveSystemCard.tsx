import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { type PointerEvent } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { countUp, formatMs } from "@/features/live-system/probe";
import { SystemMap } from "@/features/live-system/SystemMap";
import { MEASURED_NODES } from "@/features/live-system/topology";
import { useLiveSystem, useSecondsSince } from "@/features/live-system/useLiveSystem";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/**
 * Tarjeta del hero: el mapa vivo de la plataforma sobre un plano inclinado
 * que sigue al puntero, con la cabecera de estado medida en este momento.
 */
export function LiveSystemCard() {
  const { t, href } = useI18n();
  const m = t.liveSystem;
  const { data: probe, isError } = useLiveSystem();
  const seconds = useSecondsSince(probe?.checkedAt);
  const reduced = useReducedMotion();

  const up = probe ? countUp(probe.nodes) : 0;
  const total = MEASURED_NODES.length;
  const healthy = probe !== undefined && up === total;

  // Inclinación 3D: base de 10° más ±6° según el puntero, con muelle.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [16, 4]), { stiffness: 120, damping: 18 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const statusText = !probe
    ? isError
      ? m.offline
      : m.checking
    : m.verified(up, total);

  return (
    <div className="relative" onPointerMove={onMove} onPointerLeave={onLeave}>
      <p role="status" className="sr-only">
        {probe ? m.statusSummary(up, total, formatMs(probe.roundTripMs)) : statusText}
      </p>

      {/* Cabecera tipo panel de control */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[0.7rem]">
        <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/[0.08] px-2.5 py-1 uppercase tracking-[0.16em] text-success">
          <span className="relative flex size-1.5">
            {!reduced && (
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/70" />
            )}
            <span className="relative inline-flex size-1.5 rounded-full bg-success" />
          </span>
          {m.live}
        </span>
        <span className={cn(healthy ? "text-ink" : "text-muted")}>{statusText}</span>
        <span className="text-muted">
          {m.roundTrip}{" "}
          <span className="font-semibold text-accent">{formatMs(probe?.roundTripMs)}</span>
        </span>
      </div>

      <div className="[perspective:1400px]">
        <motion.div
          style={reduced ? { rotateX: 10 } : { rotateX, rotateY }}
          className="relative aspect-[1/0.92] rounded-[1.5rem] border border-line-strong bg-sunken/90 p-4 shadow-[0_40px_120px_-40px_rgb(var(--accent-rgb)/0.35)] [transform-style:preserve-3d] sm:p-6"
        >
          <div aria-hidden="true" className="bg-blueprint absolute inset-0 rounded-[1.5rem] opacity-70" />
          <div className="relative size-full">
            <SystemMap probe={probe} />
          </div>

          {/* Lectura de la petición del visitante, dentro del propio mapa */}
          <div className="absolute bottom-4 right-4 text-right sm:bottom-6 sm:right-6">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
              {m.yourRequest} · {m.checkedAgo(seconds)}
            </p>
            <p className="font-display text-4xl leading-none text-accent sm:text-5xl">
              {formatMs(probe?.roundTripMs)}
            </p>
            <p className="mt-1 max-w-[12rem] font-mono text-[0.6rem] leading-snug text-faint">
              {m.yourRequestHint}
            </p>
          </div>
        </motion.div>
      </div>

      <a
        href={href("/#system")}
        className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
      >
        <ArrowDown className="size-3.5" aria-hidden="true" />
        {m.explore}
      </a>
    </div>
  );
}
