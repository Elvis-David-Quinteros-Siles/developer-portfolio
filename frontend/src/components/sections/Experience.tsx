import { motion, useInView, useScroll } from "framer-motion";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { useRef } from "react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { useExperience } from "@/hooks/usePortfolioData";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/** Logros visibles por puesto; el resto queda a un clic (revelado progresivo). */
const VISIBLE_ACHIEVEMENTS = 3;

function Achievement({ text }: { text: string }) {
  return (
    <li className="flex gap-2.5 text-sm text-muted">
      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
      <span className="leading-relaxed">{text}</span>
    </li>
  );
}

/** Línea de lectura (55 % del viewport): el relleno del riel y los nodos (margen -45 %) la comparten. */

/** Nodo del riel: se enciende al cruzar la línea de lectura; el puesto actual late. */
function RailNode({ current, reduced }: { current: boolean; reduced: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reached = useInView(ref, { margin: "0px 0px -45% 0px" });
  const lit = reduced || reached;
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="absolute left-[15.25rem] top-[3.05rem] hidden -translate-x-1/2 md:block"
    >
      {current && lit && !reduced && (
        <span className="absolute inset-0 animate-ping rounded-full bg-success/50" />
      )}
      <span
        className={cn(
          "relative block size-3 rounded-full border-2 transition-all duration-500",
          !lit && "scale-75 border-line-strong bg-bg",
          lit && (current ? "border-success bg-success shadow-[0_0_12px_var(--color-success)]" : "border-accent bg-bg shadow-[0_0_10px_rgb(var(--accent-rgb)/0.7)]"),
        )}
      />
    </span>
  );
}

/**
 * Trayectoria en dos columnas: fechas y empresa a la izquierda (se escanean
 * de un vistazo), rol y logros a la derecha. El puesto actual se marca.
 */
export function Experience() {
  const { t, format } = useI18n();
  const m = t.experience;
  const { data: experience } = useExperience();
  const sorted = [...experience].sort((a, b) => a.display_order - b.display_order);
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  // El riel se dibuja con el scroll: llega a cada puesto cuando cruza la línea de lectura.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 55%"] });

  return (
    <section id="experience" aria-label={m.ariaLabel} className="relative scroll-mt-20">
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow={m.heading.eyebrow}
          title={m.heading.title}
          description={m.heading.description}
        />

        <ol ref={listRef} className="relative border-t border-line">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-[15.25rem] hidden w-px bg-line md:block"
          />
          <motion.span
            aria-hidden="true"
            className="absolute inset-y-0 left-[15.25rem] hidden w-px origin-top bg-gradient-to-b from-violet via-accent to-accent2 shadow-[0_0_10px_rgb(var(--accent-rgb)/0.6)] md:block"
            style={{ scaleY: reduced ? 1 : scrollYProgress }}
          />
          {sorted.map((exp, i) => {
            const current = !exp.end_date;
            const visible = exp.achievements.slice(0, VISIBLE_ACHIEVEMENTS);
            const hidden = exp.achievements.slice(VISIBLE_ACHIEVEMENTS);
            return (
              <Reveal
                as="li"
                key={exp.id}
                delay={i * 0.05}
                className="relative grid gap-4 border-b border-line py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10"
              >
                <RailNode current={current} reduced={reduced} />
                <div>
                  <p className="font-mono text-xs text-muted">
                    {format.month(exp.start_date)} — {format.month(exp.end_date)}
                  </p>
                  <p className="mt-2 font-semibold text-ink">{exp.company}</p>
                  <p className="text-sm text-faint">{exp.location}</p>
                  {current && (
                    <Badge variant="success" className="mt-3">
                      <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
                      {m.current}
                    </Badge>
                  )}
                </div>

                <div className="max-w-3xl">
                  <h3
                    className={cn(
                      "font-display text-3xl leading-tight",
                      current ? "text-ink" : "text-ink/90",
                    )}
                  >
                    {exp.role}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{exp.description}</p>

                  {visible.length > 0 && (
                    <ul className="mt-5 space-y-2.5">
                      {visible.map((a) => (
                        <Achievement key={a} text={a} />
                      ))}
                    </ul>
                  )}
                  {hidden.length > 0 && (
                    <details className="group mt-2.5">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md py-1 text-sm font-medium text-accent hover:underline [&::-webkit-details-marker]:hidden">
                        {m.showMore(hidden.length)}
                        <ChevronDown
                          className="size-4 transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <ul className="mt-2.5 space-y-2.5">
                        {hidden.map((a) => (
                          <Achievement key={a} text={a} />
                        ))}
                      </ul>
                    </details>
                  )}

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.tech.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
