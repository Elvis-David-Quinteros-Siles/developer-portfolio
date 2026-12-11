import { ArrowRight, FileDown } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * Banda de conversión a mitad de la portada. Va después de las demos: quien
 * llegó hasta aquí ya vio pruebas suficientes y es el mejor momento para
 * ofrecerle el siguiente paso, en vez de esperar al pie de la página.
 */
export function CtaBand() {
  const { t, href } = useI18n();
  const m = t.conversion.band;

  return (
    <section aria-label={m.ariaLabel} className="relative px-4 py-16 sm:px-6">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[1.5rem] border border-accent/25 bg-surface px-6 py-12 sm:px-12 sm:py-14">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent-rgb)/0.22),transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-16 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent2-rgb)/0.14),transparent)]"
        />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {m.eyebrow}
            </p>
            <h2 className="font-display text-balance text-4xl leading-[1.05] text-ink sm:text-5xl">
              {m.title}
            </h2>
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted">{m.text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <Magnetic>
              <Button asChild size="lg" className="w-full">
                <a href={href("/#contact")}>
                  {m.primary}
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </Magnetic>
            <Button asChild variant="ghost" size="lg">
              <a href={t.layout.nav.cvHref} download>
                <FileDown aria-hidden="true" />
                {m.secondary}
              </a>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
