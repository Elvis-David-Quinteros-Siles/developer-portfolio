import {
  ArrowLeftRight,
  ChartColumn,
  ClipboardList,
  ExternalLink,
  Mail,
  Package,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { ParallaxGlow } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n/I18nProvider";
import type { Messages } from "@/i18n/messages";

/** App en producción (proyecto ~/stocknova, servido en stocknova.edqs.online). */
const APP_URL = "https://stocknova.edqs.online";
/** Cuenta pública con rol "Demo": la API bloquea toda escritura (middleware ReadOnlyDemo). */
const DEMO_EMAIL = "demo@edqs.online";
const DEMO_PASSWORD = "demo-stocknova";

type Module = keyof Messages["stockNova"]["modules"];

/** Icono de cada módulo; el texto sale del catálogo (mismo orden). */
const MODULE_ICONS = {
  products: Package,
  stock: Warehouse,
  sales: ShoppingCart,
  transfers: Truck,
  units: ArrowLeftRight,
  kardex: ClipboardList,
  dashboard: ChartColumn,
  auth: ShieldCheck,
} satisfies Record<Module, LucideIcon>;

const STACK = ["Laravel 11", "Vue 3", "Vuetify", "PostgreSQL", "MinIO", "JWT", "Docker", "GitLab CI"];

/**
 * Sistema de inventario en producción: módulos de negocio, arquitectura de
 * despliegue y acceso a la app.
 */
export function StockNova() {
  const { t, href } = useI18n();
  const m = t.stockNova;

  return (
    <section id="stocknova" aria-label={m.ariaLabel} className="relative scroll-mt-20 overflow-hidden">
      <ParallaxGlow tone="accent" className="-left-40 top-1/3" speed={0.3} />
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          size="md"
          eyebrow={m.eyebrow}
          title={m.title}
          description={m.description}
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal>
            <Card className="flex h-full flex-col p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">{m.modulesLabel}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {(Object.keys(MODULE_ICONS) as Module[]).map((key) => {
                  const Icon = MODULE_ICONS[key];
                  return (
                    <li key={key} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {m.modules[key]}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {STACK.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="flex h-full flex-col p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent2">{t.common.architectureLabel}</p>
              <pre className="overflow-x-auto rounded-lg border border-line-strong p-4 font-mono text-xs leading-relaxed text-ink">
                {m.flow.join("\n")}
              </pre>
              <p className="mt-6 mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent2">{m.demoAccount}</p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-lg border border-line-strong p-4 font-mono text-sm">
                <dt className="text-muted">{m.user}</dt>
                <dd className="text-ink select-all">{DEMO_EMAIL}</dd>
                <dt className="text-muted">{m.password}</dt>
                <dd className="text-ink select-all">{DEMO_PASSWORD}</dd>
              </dl>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {m.demoNote}
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Button asChild>
                  <a href={APP_URL} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" />
                    {t.common.openApp}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={href("/#contact")}>
                    <Mail aria-hidden="true" />
                    {m.contact}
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
