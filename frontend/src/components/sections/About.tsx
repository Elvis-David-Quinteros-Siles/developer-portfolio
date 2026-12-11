import { Compass, MapPin, Quote, Target, Wrench } from "lucide-react";
import { useState } from "react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { Parallax, ParallaxGlow } from "@/components/motion/Parallax";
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
  const { t } = useI18n();
  const { about } = t;
  const { data: profile } = useProfile();
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section
      id="about"
      aria-label={about.ariaLabel}
      className="relative scroll-mt-20 overflow-hidden"
    >
      <ParallaxGlow tone="accent2" className="-left-40 top-1/3" speed={0.25} />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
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
            {profile.photo_url && !photoFailed && (
              <Reveal>
                {/* Tarjeta de presentación: cara, nombre y rol antes de los pilares */}
                <div className="spotlight flex items-center gap-5 rounded-xl2 border border-line bg-surface/70 p-5">
                  <span className="shrink-0 rounded-2xl bg-gradient-to-br from-accent to-accent2 p-0.5 shadow-[0_12px_40px_-12px_rgb(var(--accent-rgb)/0.6)]">
                    <img
                      src={profile.photo_url}
                      alt={t.hero.photoAlt(profile.full_name)}
                      width={96}
                      height={96}
                      loading="lazy"
                      decoding="async"
                      onError={() => setPhotoFailed(true)}
                      className="size-24 rounded-[0.9rem] object-cover"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-2xl leading-tight text-ink">{profile.full_name}</p>
                    <p className="mt-1 text-sm text-muted">{profile.headline}</p>
                    {profile.location && (
                      <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-faint">
                        <MapPin className="size-3 text-accent" aria-hidden="true" />
                        {profile.location}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            )}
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
