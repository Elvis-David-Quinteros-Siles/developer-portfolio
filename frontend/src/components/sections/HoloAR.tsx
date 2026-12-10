import { Download, ExternalLink, QrCode, ScanLine, Smartphone, type LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { ParallaxGlow } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n/I18nProvider";
import type { Messages } from "@/i18n/messages";

/** Visor AR de la tarjeta de prueba (proyecto ~/holo, servido en holo.edqs.online). */
const HOLO_VIEWER_URL = "https://holo.edqs.online/c/elvis";
const HOLO_QR_URL = "/holo/holo-qr.svg";
const HOLO_CARD_URL = "/holo/holo-tarjeta.webp";

type Step = keyof Messages["holo"]["steps"];

/** Icono de cada paso; el texto sale del catálogo (mismo orden). */
const STEP_ICONS = { scan: QrCode, open: Smartphone, aim: ScanLine } satisfies Record<Step, LucideIcon>;

const STACK = ["WebAR", "MindAR", "Three.js", "React", "WebXR"];

/**
 * Demo en vivo de Holo: el QR abre el visor AR en el teléfono y la tarjeta,
 * mostrada en esta misma pantalla, es el marcador que la cámara reconoce.
 */
export function HoloAR() {
  const { t } = useI18n();
  const m = t.holo;

  return (
    <section id="holo" aria-label={m.ariaLabel} className="relative scroll-mt-20 overflow-hidden">
      <ParallaxGlow tone="accent2" className="-left-40 top-1/3" speed={0.3} />
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          size="md"
          eyebrow={m.eyebrow}
          title={m.title}
          description={m.description}
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal>
            <Card className="flex h-full flex-col p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">{m.openViewerStep}</p>
              <a
                href={HOLO_VIEWER_URL}
                target="_blank"
                rel="noreferrer"
                className="mx-auto block w-full max-w-[240px] rounded-xl bg-white p-3 shadow-[0_0_40px_-12px_rgb(var(--accent-rgb)/0.5)]"
                aria-label={m.qrAriaLabel}
              >
                <img src={HOLO_QR_URL} alt={m.qrAlt} className="block w-full" width={240} height={240} />
              </a>

              <ol className="mt-6 space-y-3">
                {(Object.keys(STEP_ICONS) as Step[]).map((key) => {
                  const Icon = STEP_ICONS[key];
                  return (
                    <li key={key} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {m.steps[key]}
                    </li>
                  );
                })}
              </ol>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {[...STACK, m.voiceAi].map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="flex h-full flex-col p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent2">{m.scanCardStep}</p>
              <div className="flex flex-1 items-center">
                <img
                  src={HOLO_CARD_URL}
                  alt={m.cardAlt}
                  className="w-full rounded-lg border border-line-strong"
                  width={1200}
                  height={756}
                  loading="lazy"
                />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {m.onPhone}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild>
                  <a href={HOLO_VIEWER_URL} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" />
                    {m.openViewer}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={HOLO_CARD_URL} download="holo-tarjeta.webp">
                    <Download aria-hidden="true" />
                    {m.downloadCard}
                  </a>
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
