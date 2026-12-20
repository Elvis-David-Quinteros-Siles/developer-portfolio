import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, FileDown, Github, Linkedin, MapPin } from "lucide-react";
import { useMemo, useRef, useState } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CountUp } from "@/components/motion/CountUp";
import { ParticleField } from "@/components/motion/ParticleField";
import { WordReveal } from "@/components/motion/WordReveal";
import { StackMarquee } from "@/components/sections/StackMarquee";
import { Magnetic } from "@/components/motion/Magnetic";
import { Button } from "@/components/ui/button";
import { AskTrigger } from "@/features/assistant/AskTrigger";
import { useBootReady } from "@/features/live-system/bootSignal";
import { LiveSystemCard } from "@/features/live-system/LiveSystemCard";
import { useExperience, useProfile, useProjects } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";
import { initials } from "@/lib/utils";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

/** Años desde el primer puesto registrado (2023 → "3" en 2026). */
function yearsSince(dates: string[]): number {
  const years = dates.map((d) => new Date(d).getUTCFullYear()).filter(Number.isFinite);
  if (years.length === 0) return 0;
  return new Date().getUTCFullYear() - Math.min(...years);
}

export function Hero() {
  const { t, href } = useI18n();
  const m = t.hero;
  const { data: profile } = useProfile();
  const { data: experience } = useExperience();
  const { data: projects } = useProjects();
  const bootReady = useBootReady();

  // Prueba social con cifras verificables: dos salen del SSO (CV) y dos se
  // calculan de los propios datos, así nunca quedan desactualizadas.
  const stats = useMemo(
    () => [
      { value: 900, suffix: "+", label: m.stats.tests },
      { value: 5, suffix: "", label: m.stats.systems },
      { value: yearsSince(experience.map((e) => e.start_date)), suffix: "+", label: m.stats.years },
      { value: projects.length, suffix: "", label: m.stats.projects },
    ].filter((s) => s.value > 0),
    [experience, projects, m.stats],
  );
  const [photoFailed, setPhotoFailed] = useState(false);

  // Parallax por capas al hacer scroll: el fondo se aleja, el texto sube y se
  // desvanece, la terminal queda "más cerca" y baja levemente. Solo transform.
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const terminalY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const terminalScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label={m.ariaLabel}
      className="relative overflow-hidden"
    >
      <motion.div
        className="bg-blueprint absolute inset-0"
        style={reduced ? undefined : { y: gridY }}
        aria-hidden="true"
      />
      <motion.div
        className="aurora"
        style={reduced ? undefined : { y: glowY, scale: glowScale }}
        aria-hidden="true"
      />
      <ParticleField className="opacity-80 [mask-image:radial-gradient(ellipse_80%_75%_at_60%_45%,black_40%,transparent_100%)]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-4 pb-12 pt-28 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:pb-16 lg:pt-36">
        <motion.div
          variants={container}
          initial="hidden"
          animate={bootReady ? "show" : "hidden"}
          style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          <motion.p
            variants={item}
            className="mb-8 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-success/25 bg-success/[0.07] px-3 py-1 font-mono text-xs text-muted"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/60" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            <span className="text-ink">{m.available}</span>
            <span className="text-faint" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3 text-accent" aria-hidden="true" />
              {m.remote}
            </span>
          </motion.p>

          <motion.h1 variants={item} className="text-ink">
            <span className="mb-4 flex items-center gap-3 text-base font-medium tracking-normal text-muted sm:text-lg">
              <span className="rounded-full bg-gradient-to-br from-accent to-accent2 p-0.5 shadow-[0_0_24px_rgb(var(--accent-rgb)/0.35)]">
                <span className="flex size-12 items-center justify-center overflow-hidden rounded-full bg-surface font-mono text-xs font-bold text-accent sm:size-14">
                  {profile.photo_url && !photoFailed ? (
                    <img
                      src={profile.photo_url}
                      alt={m.photoAlt(profile.full_name)}
                      className="size-full object-cover"
                      loading="eager"
                      onError={() => setPhotoFailed(true)}
                    />
                  ) : (
                    initials(profile.full_name)
                  )}
                </span>
              </span>
              {profile.full_name}
            </span>
            <span className="font-display block text-balance text-[3.1rem] leading-[0.98] sm:text-7xl xl:text-[5.25rem]">
              <WordReveal
                text={m.promiseLead}
                highlight={m.promiseHighlight}
                trigger="mount"
                ready={bootReady}
              />
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 font-mono text-sm text-accent2 sm:text-base">
            {profile.headline
              .split("·")
              .map((part) => part.trim())
              .join(" · ")}
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-pretty leading-relaxed text-muted">
            {m.pitch}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic className="w-full sm:w-auto">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={href("/#contact")}>
                  {m.primaryCta}
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </Magnetic>
            <Button asChild variant="outline" size="lg" className="flex-1 sm:flex-none">
              <a href={t.layout.nav.cvHref} download>
                <FileDown aria-hidden="true" />
                {m.secondaryCta}
              </a>
            </Button>
            <div className="flex gap-3">
              {profile.github_url && (
                <Button asChild variant="outline" size="icon" className="size-12">
                  <a href={profile.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github aria-hidden="true" />
                  </a>
                </Button>
              )}
              {profile.linkedin_url && (
                <Button asChild variant="outline" size="icon" className="size-12">
                  <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin aria-hidden="true" />
                  </a>
                </Button>
              )}
            </div>
          </motion.div>
          <motion.p
            variants={item}
            className="mt-3 flex flex-col gap-1 font-mono text-xs text-faint sm:flex-row sm:gap-2"
          >
            {m.reassurance.split(" · ").map((part, i) => (
              <span key={part} className="flex items-center gap-2 whitespace-nowrap">
                {i > 0 && (
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                )}
                {part}
              </span>
            ))}
          </motion.p>
          <motion.div variants={item} className="mt-8">
            <AskTrigger />
          </motion.div>
        </motion.div>

        {/* En móvil el mapa vive solo en el recorrido (justo debajo): aquí sería un duplicado */}
        <motion.div
          className="hidden lg:block"
          style={reduced ? undefined : { y: terminalY, scale: terminalScale }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={bootReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.98 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <LiveSystemCard />
          </motion.div>
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:pb-24">
        <dl
          aria-label={m.stats.ariaLabel}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-xl2 border border-line bg-line md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-surface/90 px-5 py-5 sm:px-6">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="font-display block text-5xl leading-none text-accent sm:text-6xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </span>
                <span className="mt-1 block text-sm leading-snug text-muted" aria-hidden="true">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:gap-6">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint">
            {m.trustedBy.label}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {m.trustedBy.names.map((name) => (
              <li key={name} className="text-sm font-semibold tracking-tight text-muted">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <StackMarquee />
    </section>
  );
}
