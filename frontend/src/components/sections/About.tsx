import { Compass, Quote, Target, Wrench } from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { Parallax, ParallaxGlow, ParallaxWatermark } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Card, CardContent } from "@/components/ui/card";
import { useProfile } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";

/** Pilares de trabajo: el icono es de la UI; título y texto, del catálogo. */
const PILLARS = [
  { icon: Wrench, key: "specialties" },
  { icon: Compass, key: "approach" },
  { icon: Target, key: "goal" },
] as const;

export function About() {
  const { about } = useI18n().t;
  const { data: profile } = useProfile();

  return (
    <section
      id="about"
      aria-label={about.ariaLabel}
      className="relative scroll-mt-20 overflow-hidden"
    >
      <ParallaxWatermark text="01" />
      <ParallaxGlow tone="violet" className="-left-40 top-1/3" speed={0.25} />
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow={about.heading.eyebrow}
          title={about.heading.title}
          description={about.heading.description}
        />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <Parallax speed={0.05} className="space-y-5 leading-relaxed text-muted">
              <p>{profile.bio}</p>
              <p>{about.story}</p>
              <figure className="relative mt-8 rounded-xl2 border border-line bg-surface/60 p-6">
                <Quote className="absolute -top-3 left-6 size-6 text-accent" aria-hidden="true" />
                <blockquote className="italic leading-relaxed text-ink">
                  {profile.philosophy}
                </blockquote>
                <figcaption className="mt-3 font-mono text-xs text-faint">
                  {about.philosophyCaption}
                </figcaption>
              </figure>
            </Parallax>
          </Reveal>

          <Parallax speed={-0.08} className="space-y-4">
            {PILLARS.map((pillar, i) => (
              <Reveal key={pillar.key} delay={i * 0.08}>
                <Card>
                  <CardContent className="flex gap-4 p-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                      <pillar.icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink">{about.pillars[pillar.key].title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {about.pillars[pillar.key].text}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </Parallax>
        </div>
      </div>
    </section>
  );
}
