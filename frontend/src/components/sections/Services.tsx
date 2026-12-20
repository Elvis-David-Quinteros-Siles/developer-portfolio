import { ArrowUpRight, BrainCircuit, Gauge, Layers, ShieldCheck, type LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { useI18n } from "@/i18n/I18nProvider";
import type { Messages } from "@/i18n/messages";
import { cn } from "@/lib/utils";

type ServiceKey = keyof Messages["services"]["items"];

/**
 * Bento de servicios: tamaño desigual a propósito (el principal ocupa dos
 * columnas) para que haya un punto de entrada claro. Cada tarjeta enlaza a
 * su prueba: la experiencia, el caso o la arquitectura de este sitio.
 */
const SERVICES: ReadonlyArray<{ key: ServiceKey; icon: LucideIcon; to: string; wide?: boolean }> = [
  { key: "backend", icon: ShieldCheck, to: "/#experience", wide: true },
  { key: "ai", icon: BrainCircuit, to: "/projects/aml-multiagent-platform" },
  { key: "devops", icon: Gauge, to: "/#architecture" },
  { key: "architecture", icon: Layers, to: "/projects/infraestructura-core-observabilidad", wide: true },
];

export function Services() {
  const { t, href } = useI18n();
  const m = t.services;

  return (
    <section id="services" aria-label={m.ariaLabel} className="relative scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow={m.heading.eyebrow}
          title={m.heading.title}
          description={m.heading.description}
        />

        <div className="grid gap-4 md:grid-cols-3">
          {SERVICES.map(({ key, icon: Icon, to, wide }, i) => {
            const item = m.items[key];
            return (
              <Reveal key={key} delay={i * 0.06} className={cn("h-full", wide && "md:col-span-2")}>
                <a
                  href={href(to)}
                  className="spotlight group relative isolate flex h-full flex-col overflow-hidden rounded-xl2 border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/40 sm:p-8"
                >
                  {/* Numeral editorial: llena el lado vacío de las tarjetas anchas sin añadir texto.
                   * Solo en lg, donde cabe junto al texto (más estrecho, se pisaban). */}
                  {wide && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-8 top-1/2 -z-10 hidden -translate-y-1/2 select-none font-display text-[11rem] leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_var(--color-line-strong)] group-hover:[-webkit-text-stroke:1px_rgb(var(--accent-rgb)/0.45)] lg:block"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  )}
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-xl border border-accent/25 bg-gradient-to-br from-accent/20 to-accent2/5 text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="size-5 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display mt-6 text-3xl sm:mt-8 leading-tight text-ink sm:text-[2.1rem]">
                    {item.title}
                  </h3>
                  <p className={cn("mt-3 leading-relaxed text-muted", wide && "max-w-xl lg:max-w-[27rem]")}>
                    {item.text}
                  </p>
                  <span aria-hidden="true" className="min-h-6 flex-1 sm:min-h-8" />
                  <p className="flex items-center gap-2 border-t border-line pt-5 font-mono text-xs text-muted">
                    <span className="uppercase tracking-[0.18em] text-accent">{m.proofLabel}</span>
                    <span aria-hidden="true" className="h-px w-4 bg-line-strong" />
                    {item.proof}
                  </p>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16 lg:mt-20">
          <h3 className="mb-8 font-mono text-xs uppercase tracking-[0.22em] text-muted">
            {m.process.label}
          </h3>
          <ol className="grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {m.process.steps.map((step, i) => (
              <li key={step.title}>
                <span className="font-display text-5xl leading-none text-accent/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 font-semibold text-ink">{step.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
