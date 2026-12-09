import { ArrowDownRight } from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { useI18n } from "@/i18n/I18nProvider";
import type { Messages } from "@/i18n/messages";

type LabKey = keyof Messages["lab"]["items"];

/** Ancla de cada demo, en el orden en que aparecen en la portada. */
const LAB_ANCHORS: ReadonlyArray<{ key: LabKey; anchor: string }> = [
  { key: "aml", anchor: "#aml-mlops" },
  { key: "holo", anchor: "#holo" },
  { key: "anime", anchor: "#anime" },
  { key: "stocknova", anchor: "#stocknova" },
  { key: "blog", anchor: "#blog-app" },
];

/**
 * Portada del laboratorio: agrupa las demos bajo una promesa ("puedes
 * probarlas") y un índice numerado, así se perciben como un conjunto y no
 * como cinco secciones sueltas.
 */
export function LabIntro() {
  const { lab } = useI18n().t;

  return (
    <section id="lab" aria-label={lab.ariaLabel} className="relative scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:pt-32">
        <SectionHeading
          eyebrow={lab.heading.eyebrow}
          title={lab.heading.title}
          description={lab.heading.description}
          className="mb-10"
        />
        <Reveal>
          <ol
            aria-label={lab.indexAriaLabel}
            className="grid gap-px overflow-hidden rounded-xl2 border border-line bg-line sm:grid-cols-5"
          >
            {LAB_ANCHORS.map(({ key, anchor }, i) => (
              <li key={key} className="bg-surface">
                <a
                  href={anchor}
                  className="group flex h-full items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-raised"
                >
                  <span>
                    <span className="block font-mono text-[0.7rem] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 block text-sm font-medium text-ink">
                      {lab.items[key]}
                    </span>
                  </span>
                  <ArrowDownRight
                    className="size-4 shrink-0 text-faint transition-all group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
