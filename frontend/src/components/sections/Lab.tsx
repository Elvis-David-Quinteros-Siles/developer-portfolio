import * as TabsPrimitive from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { ParallaxGlow } from "@/components/motion/Parallax";
import { AmlMlops } from "@/components/sections/AmlMlops";
import { AnimeRecommender } from "@/components/sections/AnimeRecommender";
import { BlogPlatform } from "@/components/sections/BlogPlatform";
import { HoloAR } from "@/components/sections/HoloAR";
import { LAB_DEMOS, type LabKey } from "@/components/sections/labDemos";
import { StockNova } from "@/components/sections/StockNova";
import { useI18n } from "@/i18n/I18nProvider";
import { scrollToElement } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const PANELS: Record<LabKey, ComponentType> = {
  aml: AmlMlops,
  holo: HoloAR,
  anime: AnimeRecommender,
  stocknova: StockNova,
  blog: BlogPlatform,
};

const DEMOS = LAB_DEMOS.map((d) => ({ ...d, Panel: PANELS[d.key] }));

const IDS = new Set(DEMOS.map((d) => d.id));
const demoFromHash = () => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  return IDS.has(id) ? id : null;
};

/**
 * Laboratorio como showcase con pestañas: antes eran cinco secciones
 * apiladas (~10 pantallas); ahora se ve una demo cada vez, con la barra de
 * pestañas fija mientras se lee y "siguiente demo" al final de cada una.
 *
 * Todas las demos se renderizan en el servidor (forceMount) y las inactivas
 * solo se ocultan: buscadores y lectores sin JS siguen viendo el contenido.
 */
export function Lab() {
  const { lab } = useI18n().t;
  const [active, setActive] = useState<string>(DEMOS[0]!.id);
  const listRef = useRef<HTMLDivElement>(null);

  /** Cambia de demo y, si la barra ya está pegada arriba, sube al inicio del panel. */
  const select = useCallback((id: string, { scroll = true } = {}) => {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
    const anchor = document.getElementById("lab-tabs");
    if (scroll && anchor && anchor.getBoundingClientRect().top < 80) scrollToElement("lab-tabs");
  }, []);

  // Anclas a una demo (al cargar, con el botón atrás o desde cualquier enlace)
  useEffect(() => {
    const fromHash = () => {
      const id = demoFromHash();
      if (id) setActive(id);
      return id;
    };
    // Al cargar con /#holo el navegador no puede saltar a un panel oculto:
    // salto instantáneo a la barra (antes de que arranque el scroll suave)
    if (fromHash()) document.getElementById("lab-tabs")?.scrollIntoView({ block: "start", behavior: "instant" });
    const onHashChange = () => {
      if (fromHash()) scrollToElement("lab-tabs");
    };
    window.addEventListener("hashchange", onHashChange);

    // En captura: antes que el scroll suave, que apuntaría a un panel oculto
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href*='#']");
      if (!link) return;
      const url = new URL(link.href);
      const id = decodeURIComponent(url.hash.slice(1));
      if (url.pathname !== location.pathname || !IDS.has(id)) return;
      e.preventDefault();
      e.stopPropagation();
      setActive(id);
      history.pushState(null, "", `#${id}`);
      scrollToElement("lab-tabs");
    };
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  // En móvil la barra se desplaza en horizontal: mantener visible la pestaña activa
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>(`[data-demo="${active}"]`);
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const index = DEMOS.findIndex((d) => d.id === active);

  return (
    <section id="lab" aria-label={lab.ariaLabel} className="relative scroll-mt-20">
      <ParallaxGlow tone="accent2" className="-left-40 top-1/3" speed={0.3} />
      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-20 sm:px-6 lg:pt-24">
        <SectionHeading
          eyebrow={lab.heading.eyebrow}
          title={lab.heading.title}
          description={lab.heading.description}
          className="mb-10"
        />

        <TabsPrimitive.Root value={active} onValueChange={(id) => select(id, { scroll: false })}>
          {/* Ancla para volver arriba al cambiar de demo (justo encima de la barra) */}
          <div id="lab-tabs" />
          <div className="sticky top-[4.5rem] z-20">
            <TabsPrimitive.List
              ref={listRef}
              aria-label={lab.indexAriaLabel}
              className="no-scrollbar flex snap-x gap-px overflow-x-auto rounded-xl2 [mask-image:linear-gradient(to_right,black_80%,transparent)] sm:[mask-image:none] border border-line-strong bg-line shadow-[0_18px_40px_-24px_rgb(0_0_0/0.45)] sm:grid sm:grid-cols-5 sm:overflow-visible"
            >
              {DEMOS.map(({ key, id }, i) => (
                <TabsPrimitive.Trigger
                  key={id}
                  value={id}
                  data-demo={id}
                  className={cn(
                    "group relative min-w-[9.25rem] shrink-0 snap-start bg-surface/95 px-4 py-3 backdrop-blur-xl sm:px-5 sm:py-3.5 text-left transition-colors duration-200 first:rounded-l-[calc(var(--radius-xl2)-1px)] last:rounded-r-[calc(var(--radius-xl2)-1px)] hover:bg-raised focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:min-w-0",
                    "data-[state=active]:bg-raised/95",
                  )}
                >
                  <span className="block font-mono text-[0.7rem] text-faint transition-colors group-data-[state=active]:text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-muted transition-colors group-hover:text-ink group-data-[state=active]:text-ink">
                    {lab.items[key]}
                  </span>
                  {active === id && (
                    <motion.span
                      layoutId="lab-tab"
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-gradient-to-r from-violet to-accent2 shadow-[0_0_12px_rgb(var(--accent-rgb)/0.7)]"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </TabsPrimitive.Trigger>
              ))}
            </TabsPrimitive.List>
          </div>

          {DEMOS.map(({ key, id, Panel }, i) => {
            const prev = DEMOS[i - 1];
            const next = DEMOS[i + 1] ?? DEMOS[0]!;
            return (
              <TabsPrimitive.Content
                key={id}
                value={id}
                id={id}
                forceMount
                aria-label={lab.items[key]}
                className="lab-panel scroll-mt-40 pt-12 focus-visible:outline-none data-[state=inactive]:hidden"
              >
                <Panel />

                <nav
                  aria-label={lab.indexAriaLabel}
                  className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-6"
                >
                  {prev ? (
                    <button
                      type="button"
                      onClick={() => select(prev.id)}
                      className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                    >
                      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                      <span className="hidden sm:inline">{lab.items[prev.key]}</span>
                      <span className="sm:hidden">{lab.prev}</span>
                    </button>
                  ) : (
                    <span className="hidden font-mono text-xs text-faint lg:inline">{lab.hint}</span>
                  )}
                  <p className="hidden font-mono text-xs text-faint sm:block">
                    {lab.counter} {String(index + 1).padStart(2, "0")} / {String(DEMOS.length).padStart(2, "0")}
                  </p>
                  <button
                    type="button"
                    onClick={() => select(next.id)}
                    className="group ml-auto inline-flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-2.5 text-left transition-colors hover:border-line-strong hover:bg-raised sm:ml-0"
                  >
                    <span>
                      <span className="block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                        {lab.next}
                      </span>
                      <span className="block text-sm font-medium text-ink">{lab.items[next.key]}</span>
                    </span>
                    <ArrowRight
                      className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </button>
                </nav>
              </TabsPrimitive.Content>
            );
          })}
        </TabsPrimitive.Root>
      </div>
    </section>
  );
}
