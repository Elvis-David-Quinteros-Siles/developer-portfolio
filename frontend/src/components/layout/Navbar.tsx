import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowRight, FileDown, Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useShortcutLabel } from "@/components/layout/CommandPalette";
import { Magnetic } from "@/components/motion/Magnetic";
import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/useActiveSection";
import { LanguageSwitcher } from "@/i18n/components/LanguageSwitcher";
import { useI18n } from "@/i18n/I18nProvider";
import type { Messages } from "@/i18n/messages";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/ui";

import { ThemeToggle } from "./ThemeToggle";

type NavLinkKey = keyof Messages["layout"]["nav"]["links"];

/**
 * Anclas de la portada, en el mismo orden que las secciones. Pocas a propósito
 * (ley de Hick): siete destinos claros (seis anclas y el blog) y un único CTA en vez de once enlaces
 * que compiten entre sí. Las demos del laboratorio cuelgan de "lab".
 */
const NAV_LINKS: ReadonlyArray<{ to: string; key: NavLinkKey }> = [
  { to: "/#services", key: "services" },
  { to: "/#experience", key: "experience" },
  { to: "/#projects", key: "projects" },
  { to: "/#lab", key: "lab" },
  { to: "/#skills", key: "skills" },
  { to: "/#about", key: "about" },
  { to: "/blog", key: "blog" },
];

/** Secciones que "pertenecen" a cada enlace, para el scroll-spy. */
const SECTION_GROUPS: Record<NavLinkKey, readonly string[]> = {
  services: ["services"],
  experience: ["experience"],
  projects: ["projects"],
  lab: ["lab", "aml-mlops", "holo", "anime", "stocknova", "blog-app"],
  skills: ["skills", "architecture"],
  about: ["about", "certifications", "education"],
  blog: ["writing"],
};

export function Navbar({ pathname }: { pathname: string }) {
  const { t, href } = useI18n();
  const nav = t.layout.nav;
  const { mobileMenuOpen, setMobileMenuOpen, toggleMobileMenu, setPaletteOpen } = useUiStore();
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const shortcut = useShortcutLabel();
  const spy = useActiveSection(SECTION_GROUPS);

  // El blog es una página aparte: se marca por ruta, además de por la sección "Escritos"
  const onBlog = pathname === "/blog" || pathname.startsWith("/blog/");
  const isActive = (link: (typeof NAV_LINKS)[number]) =>
    link.key === "blog" ? onBlog || spy === "blog" : spy === link.key;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cierra el menú móvil al navegar entre anclas de la misma página (las rutas
  // nuevas son cargas completas: el menú arranca cerrado)
  useEffect(() => {
    const onHashChange = () => setMobileMenuOpen(false);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [setMobileMenuOpen]);

  // Escape cierra el menú móvil y devuelve el foco al botón que lo abrió
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  // Barra flotante al hacer scroll: a tope de página se funde con el hero; al
  // bajar se separa del borde como una pastilla de cristal más compacta.
  const floating = scrolled || mobileMenuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ease-out motion-reduce:transition-none",
        floating ? "px-2 pt-2 sm:px-4 sm:pt-3" : "px-0 pt-0",
      )}
    >
      <div
        className={cn(
          "relative mx-auto max-w-6xl rounded-2xl border transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none",
          floating
            ? "glass border-line-strong shadow-[0_18px_40px_-20px_rgb(var(--shadow-rgb)/var(--shadow-alpha))]"
            : "border-transparent",
        )}
      >
        <nav
          aria-label={nav.ariaLabel}
          className={cn(
            "flex items-center justify-between gap-3 px-3 transition-[height] duration-300 motion-reduce:transition-none sm:px-4",
            floating ? "h-14" : "h-16",
          )}
        >
          {/* Marca: isotipo + EDQS (las iniciales de Elvis David Quinteros Siles) */}
          <a
            href={href("/")}
            className="group flex shrink-0 items-center gap-2.5 rounded-lg"
            aria-label={nav.homeAriaLabel}
          >
            <img
              src="/logo-mark.png"
              alt=""
              width={32}
              height={32}
              // Decorativo: el nombre lo aportan el texto contiguo y el aria-label
              // del enlace. width/height evitan el salto de layout al cargar.
              className="size-8 shrink-0 transition-[filter,transform] duration-300 group-hover:-rotate-6 group-hover:drop-shadow-[0_0_10px_rgb(var(--accent-rgb)/0.55)] motion-reduce:group-hover:rotate-0"
            />
            <span className="flex flex-col leading-none">
              <span className="font-mono text-[0.95rem] font-bold tracking-[0.2em] text-ink">EDQS</span>
              <span className="mt-1 hidden font-mono text-[0.58rem] uppercase tracking-[0.28em] text-accent2 sm:block lg:hidden xl:block">
                Technologies
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link);
              return (
                <li key={link.to} className="relative">
                  <a
                    href={href(link.to)}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "relative z-10 block whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors duration-200",
                      active ? "text-ink" : "text-muted hover:bg-raised/70 hover:text-ink",
                    )}
                  >
                    {nav.links[link.key]}
                  </a>
                  {/* Pastilla que se desliza entre enlaces al cambiar de sección,
                   * con un punto amapola que marca dónde estás. */}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-line-strong bg-raised"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    >
                      <span className="absolute -bottom-[3px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-violet shadow-[0_0_8px_rgb(var(--accent-rgb)/0.9)]" />
                    </motion.span>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            {/* Utilidades agrupadas en un solo control: menos ruido visual que
             * tres cajas sueltas, y el CTA queda como único elemento destacado. */}
            <div className="flex items-center gap-0.5 rounded-xl border border-line bg-surface/50 p-0.5">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label={t.palette.triggerAriaLabel}
                aria-keyshortcuts="Meta+K Control+K /"
                title={`${t.palette.trigger} (${shortcut})`}
                className="inline-flex size-8 items-center justify-center gap-2 rounded-lg text-muted transition-colors duration-200 hover:bg-raised hover:text-ink xl:w-auto xl:px-2"
              >
                <Search className="size-4" aria-hidden="true" />
                <kbd className="hidden whitespace-nowrap rounded border border-line px-1 font-mono text-[0.62rem] text-faint xl:inline">
                  {shortcut}
                </kbd>
              </button>
              <span aria-hidden="true" className="h-4 w-px bg-line-strong" />
              <ThemeToggle className="size-8 border-transparent hover:border-transparent" />
              <span aria-hidden="true" className="h-4 w-px bg-line-strong" />
              <LanguageSwitcher pathname={pathname} className="border-transparent p-0" />
            </div>
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <a href={nav.cvHref} download aria-label={nav.cvAriaLabel} title={nav.cvMobile}>
                <FileDown aria-hidden="true" />
                <span className="hidden xl:inline">CV</span>
              </a>
            </Button>
            <Magnetic className="hidden sm:inline-flex" strength={0.2}>
              <Button asChild size="sm" className="rounded-full px-4">
                <a href={href("/#contact")} aria-label={nav.ctaAriaLabel} className="group">
                  {nav.cta}
                  <ArrowRight aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </Button>
            </Magnetic>
            <Button
              ref={menuButtonRef}
              variant="ghost"
              size="icon"
              className="size-9 lg:hidden"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? nav.closeMenu : nav.openMenu}
              onClick={toggleMobileMenu}
            >
              {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </nav>

        {/* Progreso de lectura: sigue el scroll 1:1 (no es animación decorativa) */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className={cn(
            "absolute inset-x-4 -bottom-px h-0.5 origin-left rounded-full bg-gradient-to-r from-violet to-accent2 transition-opacity duration-300",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-line lg:hidden"
            >
              <ul className="px-2 py-3">
                {NAV_LINKS.map((link, i) => {
                  const active = isActive(link);
                  return (
                    <li key={link.to}>
                      <a
                        href={href(link.to)}
                        aria-current={active ? "location" : undefined}
                        className={cn(
                          "flex items-center gap-4 rounded-xl px-3 py-3 text-base transition-colors hover:bg-raised hover:text-ink",
                          active ? "bg-raised text-ink" : "text-muted",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn("font-mono text-xs", active ? "text-accent" : "text-faint")}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {nav.links[link.key]}
                        {active && (
                          <span aria-hidden="true" className="ml-auto size-1.5 rounded-full bg-violet" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="grid grid-cols-2 gap-2 border-t border-line p-3">
                <Button asChild variant="outline">
                  <a href={nav.cvHref} download>
                    <FileDown aria-hidden="true" />
                    {nav.cvMobile}
                  </a>
                </Button>
                <Button asChild>
                  <a href={href("/#contact")}>
                    {nav.cta}
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
