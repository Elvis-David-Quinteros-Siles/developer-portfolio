import { GraduationCap } from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { Languages } from "@/components/sections/Languages";
import { ParallaxGlow, ParallaxWatermark } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { useEducation } from "@/hooks/usePortfolioData";
import type { Formatters } from "@/i18n/format";
import { useI18n } from "@/i18n/I18nProvider";

/** Un año calendario completo (1 ene – 31 dic) se muestra solo como el año: "2024". */
function formatPeriod(start: string, end: string | null, format: Formatters): string {
  if (
    end &&
    start.endsWith("-01-01") &&
    end.endsWith("-12-31") &&
    start.slice(0, 4) === end.slice(0, 4)
  ) {
    return start.slice(0, 4);
  }
  return `${format.month(start)} — ${format.month(end)}`;
}

export function Education() {
  const { t, format } = useI18n();
  const { data: education } = useEducation();

  return (
    <section
      id="education"
      aria-label={t.education.ariaLabel}
      className="relative scroll-mt-20 overflow-hidden"
    >
      <ParallaxWatermark text="07" />
      <ParallaxGlow tone="violet" className="-right-48 top-0" speed={0.2} />
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow={t.education.heading.eyebrow}
          title={t.education.heading.title}
          description={t.education.heading.description}
        />

        <ol className="relative ml-3 space-y-10 border-l border-line pl-8 sm:ml-6">
          {education.map((edu, i) => (
            <Reveal as="li" key={edu.id} delay={i * 0.08} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[2.55rem] top-1 flex size-6 items-center justify-center rounded-full border border-violet/40 bg-bg text-violet sm:-left-[2.58rem]"
              >
                <GraduationCap className="size-3.5" />
              </span>
              <p className="font-mono text-xs text-violet">
                {formatPeriod(edu.start_date, edu.end_date, format)}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                {edu.degree} · {edu.field}
              </h3>
              <p className="mt-0.5 text-sm text-muted">{edu.institution}</p>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{edu.description}</p>
            </Reveal>
          ))}
        </ol>

        <Languages />
      </div>
    </section>
  );
}
