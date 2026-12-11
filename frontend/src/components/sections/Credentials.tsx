import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { useState, type ReactNode } from "react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { ParallaxGlow } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Languages } from "@/components/sections/Languages";
import { useCertifications, useEducation } from "@/hooks/usePortfolioData";
import type { Formatters } from "@/i18n/format";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/** Insignia de la certificación; si falta o no carga, el ícono genérico (nunca una imagen rota). */
function CertBadge({ url }: { url: string | null | undefined }) {
  const [failed, setFailed] = useState(false);
  if (!url || failed) return <Award className="size-5" aria-hidden="true" />;
  return (
    <img
      src={url}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className="size-7 object-contain"
    />
  );
}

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

function ColumnTitle({ children, count, tone }: { children: ReactNode; count: number; tone: "accent" | "accent2" }) {
  return (
    <h3 className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
      <span className={tone === "accent" ? "text-accent" : "text-accent2"}>
        {String(count).padStart(2, "0")}
      </span>
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </h3>
  );
}

/**
 * Certificaciones y educación en una sola sección a dos columnas: son pruebas
 * de respaldo, no protagonistas, así que comparten pantalla en vez de ocupar
 * dos secciones completas. `#education` sigue existiendo como ancla.
 */
export function Credentials() {
  const { t, format } = useI18n();
  const { data: certifications } = useCertifications();
  const { data: education } = useEducation();
  const hasCerts = certifications.length > 0;

  return (
    <section
      id="certifications"
      aria-label={t.certifications.ariaLabel}
      className="relative scroll-mt-20 overflow-hidden bg-surface/30"
    >
      <ParallaxGlow tone="accent" className="-left-48 bottom-0" speed={0.25} />
      <ParallaxGlow tone="accent2" className="-right-48 top-0" speed={0.2} />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow={t.certifications.heading.eyebrow}
          title={t.certifications.heading.title}
          description={t.certifications.heading.description}
        />

        <div className={cn("grid gap-14", hasCerts && "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16")}>
          {hasCerts && (
            <div>
              <ColumnTitle count={certifications.length} tone="accent">
                {t.certifications.columns.certifications}
              </ColumnTitle>
              <ul className="grid gap-3">
                {certifications.map((cert, i) => (
                  <Reveal as="li" key={cert.id} delay={Math.min(i * 0.06, 0.24)}>
                    <div className="spotlight group flex items-start gap-4 rounded-xl2 border border-line bg-surface/70 p-4 transition-colors duration-300 hover:border-line-strong sm:p-5">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-accent2/25 text-accent ring-1 ring-accent/30">
                        <CertBadge url={cert.badge_url} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold leading-snug text-ink">{cert.name}</p>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
                          <span>{cert.issuer}</span>
                          <span aria-hidden="true" className="hidden text-faint sm:inline">·</span>
                          <span className="block w-full font-mono text-xs text-faint sm:inline sm:w-auto">
                            {format.month(cert.issue_date)}
                            {cert.expires_at
                              ? ` → ${format.month(cert.expires_at)}`
                              : ` · ${t.certifications.noExpiry}`}
                          </span>
                        </p>
                        {cert.credential_id && (
                          <p className="mt-2 truncate font-mono text-[0.7rem] text-faint">
                            ID {cert.credential_id}
                          </p>
                        )}
                      </div>
                      {cert.credential_url && (
                        <a
                          href={cert.credential_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-line px-2.5 py-1.5 text-xs text-accent transition-colors hover:border-accent/40 hover:bg-accent/10"
                        >
                          {t.certifications.verify}
                          <ExternalLink className="size-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          )}

          <div id="education" aria-label={t.education.ariaLabel} className="scroll-mt-28">
            <ColumnTitle count={education.length} tone="accent2">
              {t.certifications.columns.education}
            </ColumnTitle>
            <ol className="relative ml-3 space-y-9 border-l border-line pl-8">
              {education.map((edu, i) => (
                <Reveal as="li" key={edu.id} delay={i * 0.08} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.55rem] top-0.5 flex size-6 items-center justify-center rounded-full border border-accent2/40 bg-bg text-accent2"
                  >
                    <GraduationCap className="size-3.5" />
                  </span>
                  <p className="font-mono text-xs text-accent2">
                    {formatPeriod(edu.start_date, edu.end_date, format)}
                  </p>
                  <p className="mt-1.5 font-semibold leading-snug text-ink">
                    {edu.degree} · {edu.field}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{edu.institution}</p>
                  {edu.description && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">{edu.description}</p>
                  )}
                </Reveal>
              ))}
            </ol>

            <Languages />
          </div>
        </div>
      </div>
    </section>
  );
}
