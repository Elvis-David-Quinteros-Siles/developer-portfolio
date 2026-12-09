import { Award, ExternalLink } from "lucide-react";
import { useState } from "react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { Parallax, ParallaxGlow, ParallaxWatermark } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useCertifications } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";

/** Insignia de la certificación; si falta o no carga, el ícono genérico (nunca una imagen rota). */
function CertBadge({ url }: { url: string | null | undefined }) {
  const [failed, setFailed] = useState(false);
  if (!url || failed) return <Award className="size-6" aria-hidden="true" />;
  return (
    <img
      src={url}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className="size-8 object-contain"
    />
  );
}

export function Certifications() {
  const { t, format } = useI18n();
  const { data: certifications } = useCertifications();

  // Sin certificaciones reales cargadas, la sección no aparece (mejor nada que un placeholder).
  if (certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      aria-label={t.certifications.ariaLabel}
      className="relative scroll-mt-20 overflow-hidden bg-surface/30"
    >
      <ParallaxWatermark text="06" />
      <ParallaxGlow tone="accent" className="-left-48 bottom-0" speed={0.25} />
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow={t.certifications.heading.eyebrow}
          title={t.certifications.heading.title}
          description={t.certifications.heading.description}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal key={cert.id} delay={(i % 2) * 0.08}>
              <Parallax speed={i % 2 === 0 ? 0.05 : -0.05} className="h-full">
                <Card className="h-full">
                  <CardContent className="flex h-full gap-4 p-5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-violet/25 text-accent ring-1 ring-accent/30">
                      <CertBadge url={cert.badge_url} />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="font-semibold leading-snug text-ink">{cert.name}</h3>
                      <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                      <p className="mt-2 font-mono text-xs text-faint">
                        {format.month(cert.issue_date)}
                        {cert.expires_at
                          ? ` → ${format.month(cert.expires_at)}`
                          : ` · ${t.certifications.noExpiry}`}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                        {cert.credential_id ? (
                          <Badge className="max-w-full truncate">{cert.credential_id}</Badge>
                        ) : (
                          <span />
                        )}
                        {cert.credential_url && (
                          <a
                            href={cert.credential_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1 text-xs text-accent hover:underline"
                          >
                            {t.certifications.verify}
                            <ExternalLink className="size-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Parallax>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
