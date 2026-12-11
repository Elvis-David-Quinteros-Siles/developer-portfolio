import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef, useState } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { formatMs, type SystemProbe } from "@/features/live-system/probe";
import { SystemMap } from "@/features/live-system/SystemMap";
import { NODE_POSITIONS, TOUR_STEPS, type TourStep } from "@/features/live-system/topology";
import { useLiveSystem } from "@/features/live-system/useLiveSystem";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/** Escala de la "cámara" al enfocar un nodo. */
const ZOOM = 1.3;
/**
 * Altura de scroll por paso (vh). 58 deja leer cada paso sin que el recorrido
 * se haga eterno (7 pasos ≈ 4 pantallas, antes ≈ 5,6), y la cola corta evita
 * el hueco vacío al soltar el mapa.
 */
const STEP_VH = 58;
const TAIL_VH = 15;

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

/**
 * Recorrido con scroll: el mapa queda fijo y la cámara entra en cada servicio
 * mientras el panel cuenta qué hace, qué demuestra y qué se midió. Todo el
 * texto está también en una lista sr-only para lectores de pantalla.
 */
export function SystemTour() {
  const { t, href } = useI18n();
  const m = t.liveSystem;
  const tour = m.tour;
  const reduced = useReducedMotion();
  const { data: probe } = useLiveSystem();

  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(TOUR_STEPS.length - 1, Math.max(0, Math.floor(p * TOUR_STEPS.length)));
    setIndex(next);
  });

  const step = TOUR_STEPS[index] ?? "client";
  const target = cameraTarget(step);
  const camera = reduced
    ? { scale: 1, x: "0%", y: "0%" }
    : { scale: ZOOM, x: `${(50 - target.x) * ZOOM}%`, y: `${(50 - target.y) * ZOOM}%` };

  const content = tour.steps[step];
  const metric = stepMetric(step, probe);
  const state = probe?.nodes[step];
  const measured = !probe
    ? m.checking
    : [metric != null ? formatMs(metric) : null, state ? m.states[state] : null]
        .filter(Boolean)
        .join(" · ");

  return (
    <section id="system" aria-label={tour.ariaLabel} className="relative scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 lg:pt-24">
        <SectionHeading
          eyebrow={tour.eyebrow}
          title={tour.title}
          description={tour.description}
          className="mb-6"
        />
        {/* Scrollytelling con salida: quien ya lo vio (o no quiere) no paga 4 pantallas */}
        <a
          href={href("/#services")}
          className="group mb-10 inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
        >
          {tour.skip}
          <ArrowDown
            className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      <ol className="sr-only">
        {TOUR_STEPS.map((s) => (
          <li key={s}>
            {tour.steps[s].title}. {tour.steps[s].text} {tour.proves}: {tour.steps[s].proves}
          </li>
        ))}
      </ol>

      <div ref={trackRef} aria-hidden="true" style={{ height: `${TOUR_STEPS.length * STEP_VH + TAIL_VH}vh` }}>
        <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
            {/* Escenario con cámara */}
            <div className="relative mx-auto aspect-[1/0.92] w-full max-w-[min(100%,58svh)] overflow-hidden rounded-[1.5rem] border border-line-strong bg-sunken lg:max-w-none">
              <div className="bg-blueprint absolute inset-0 opacity-70" />
              <div
                className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(var(--accent-rgb)/0.10),transparent)]"
              />
              <motion.div
                className="absolute inset-0 p-4 sm:p-6"
                animate={camera}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <SystemMap probe={probe} focus={step} />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] shadow-[inset_0_0_80px_30px_var(--color-sunken)]" />
            </div>

            {/* Panel de lectura */}
            <div className="relative min-h-[15rem] sm:min-h-[17rem]">
              <p className="mb-4 flex items-center gap-3 font-mono text-xs text-muted">
                <span className="text-accent">
                  {String(index + 1).padStart(2, "0")} / {String(TOUR_STEPS.length).padStart(2, "0")}
                </span>
                <span className="flex gap-1">
                  {TOUR_STEPS.map((s, i) => (
                    <span
                      key={s}
                      className={cn(
                        "h-0.5 w-5 rounded-full transition-colors duration-300",
                        i <= index ? "bg-accent" : "bg-line-strong",
                      )}
                    />
                  ))}
                </span>
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <h3 className="font-display text-3xl leading-tight text-ink sm:text-[2.6rem]">
                    {content.title}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
                    {content.text}
                  </p>
                  <div className="mt-5 grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                        {tour.proves}
                      </p>
                      <p className="mt-1 text-sm text-ink">{content.proves}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                        {tour.measured}
                      </p>
                      <p className="mt-1 font-mono text-sm text-ink">{measured}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
