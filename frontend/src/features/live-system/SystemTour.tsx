import { motion, useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { formatMs, type SystemProbe } from "@/features/live-system/probe";
import { SystemMap } from "@/features/live-system/SystemMap";
import { NODE_POSITIONS, TOUR_STEPS, type TourStep } from "@/features/live-system/topology";
import { useLiveSystem } from "@/features/live-system/useLiveSystem";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/** Escala de la "cámara" al enfocar un nodo. */
const ZOOM = 1.3;
/** Tiempo de lectura por paso en reproducción automática. */
const STEP_MS = 6500;

/** Centro de la cámara para cada paso (redis encuadra también a celery). */
function cameraTarget(step: TourStep) {
  if (step === "redis") {
    const a = NODE_POSITIONS.redis;
    const b = NODE_POSITIONS.celery;
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }
  return NODE_POSITIONS[step];
}

/** Medición en vivo asociada al paso, si existe. */
function stepMetric(step: TourStep, probe?: SystemProbe): number | null | undefined {
  if (!probe) return undefined;
  switch (step) {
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

const STATE_DOT = {
  up: "bg-success",
  down: "bg-danger",
  unmeasured: "border border-faint",
} as const;

/**
 * Explorador del sistema: el mapa con cámara a la izquierda y los servicios a
 * la derecha como pestañas verticales; la activa se despliega con qué hace,
 * qué demuestra y qué se midió. Antes era un scrollytelling de ~4,6 pantallas
 * que se interponía entre el hero y el resto; ahora cabe en una y avanza solo
 * mientras está a la vista (pausa al interactuar o con movimiento reducido).
 */
export function SystemTour() {
  const { t } = useI18n();
  const m = t.liveSystem;
  const tour = m.tour;
  const reduced = useReducedMotion();
  const { data: probe } = useLiveSystem();

  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { amount: 0.45 });
  const [step, setStep] = useState<TourStep>("client");
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);
  const autoplay = playing && !reduced && inView && !hovering;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => {
      const i = TOUR_STEPS.indexOf(step);
      setStep(TOUR_STEPS[(i + 1) % TOUR_STEPS.length]!);
    }, STEP_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, step]);

  const uid = useId();
  const select = (next: TourStep) => {
    setStep(next);
    setPlaying(false); // quien elige, lee a su ritmo
  };

  const index = TOUR_STEPS.indexOf(step);
  const target = cameraTarget(step);
  const camera = reduced
    ? { scale: 1, x: "0%", y: "0%" }
    : { scale: ZOOM, x: `${(50 - target.x) * ZOOM}%`, y: `${(50 - target.y) * ZOOM}%` };

  const measuredFor = (s: TourStep) => {
    if (!probe) return m.checking;
    const metric = stepMetric(s, probe);
    const state = probe.nodes[s];
    return [metric != null ? formatMs(metric) : null, state ? m.states[state] : null]
      .filter(Boolean)
      .join(" · ");
  };

  return (
    <section
      ref={rootRef}
      id="system"
      aria-label={tour.ariaLabel}
      className="relative scroll-mt-20"
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <SectionHeading eyebrow={tour.eyebrow} title={tour.title} description={tour.description} />

        <div
          className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10"
        >
          {/* Escenario con cámara (visual: el contenido está en las pestañas) */}
          <div
            aria-hidden="true"
            className="relative mx-auto aspect-[1/0.92] w-full max-w-[min(100%,34rem)] overflow-hidden rounded-[1.5rem] border border-line-strong bg-sunken lg:sticky lg:top-24 lg:max-w-none"
          >
            <div className="bg-blueprint absolute inset-0 opacity-70" />
            <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(var(--accent-rgb)/0.10),transparent)]" />
            <motion.div
              className="absolute inset-0 p-4 sm:p-6"
              animate={camera}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <SystemMap probe={probe} focus={step} />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] shadow-[inset_0_0_80px_30px_var(--color-sunken)]" />
            <p className="absolute left-4 top-4 rounded-full border border-line bg-sunken/80 px-3 py-1 font-mono text-[0.7rem] text-muted backdrop-blur">
              <span className="text-accent">{String(index + 1).padStart(2, "0")}</span> /{" "}
              {String(TOUR_STEPS.length).padStart(2, "0")}
            </p>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">{tour.listAriaLabel}</p>
              {!reduced && (
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-pressed={playing}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] text-muted transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {playing ? <Pause className="size-3" aria-hidden="true" /> : <Play className="size-3" aria-hidden="true" />}
                  {playing ? tour.pause : tour.play}
                </button>
              )}
            </div>

            <ul aria-label={tour.listAriaLabel} className="flex flex-col gap-1.5">
              {TOUR_STEPS.map((s, i) => {
                const content = tour.steps[s];
                const active = s === step;
                const state = probe?.nodes[s];
                return (
                  <li
                    key={s}
                    className={cn(
                      "relative overflow-hidden rounded-xl border transition-colors duration-300",
                      active ? "border-line-strong bg-surface/90" : "border-transparent hover:bg-surface/50",
                    )}
                  >
                    <button
                      type="button"
                      id={`${uid}-${s}-btn`}
                      aria-expanded={active}
                      aria-controls={`${uid}-${s}-panel`}
                      onClick={() => select(s)}
                      className="group flex w-full items-center gap-3 px-4 py-3 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                    >
                      <span
                        className={cn(
                          "font-mono text-xs transition-colors",
                          active ? "text-accent" : "text-faint group-hover:text-muted",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "flex-1 font-medium transition-colors",
                          active ? "text-ink" : "text-muted group-hover:text-ink",
                        )}
                      >
                        {content.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-1.5 shrink-0 rounded-full",
                          state ? STATE_DOT[state] : "bg-accent/60",
                        )}
                      />
                    </button>

                    {/* Todo el texto queda en el HTML (SEO y lectores); solo se muestra el activo */}
                    <div
                      id={`${uid}-${s}-panel`}
                      role="region"
                      aria-labelledby={`${uid}-${s}-btn`}
                      data-state={active ? "active" : "inactive"}
                      className={cn("lab-panel px-4 pb-4 pl-11", !active && "hidden")}
                    >
                      <p className="text-pretty text-sm leading-relaxed text-muted">{content.text}</p>
                      <dl className="mt-4 grid gap-3 border-t border-line pt-3 sm:grid-cols-2">
                        <div>
                          <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                            {tour.proves}
                          </dt>
                          <dd className="mt-1 text-sm text-ink">{content.proves}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                            {tour.measured}
                          </dt>
                          <dd className="mt-1 font-mono text-sm text-ink">{measuredFor(s)}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Barra de tiempo del paso en reproducción automática */}
                    {active && autoplay && (
                      <motion.span
                        key={`${s}-progress`}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-violet to-accent2"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
