import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowRight, FileDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/i18n/components/LanguageSwitcher";
import { useI18n } from "@/i18n/I18nProvider";
import type { Messages } from "@/i18n/messages";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/ui";

import { ThemeToggle } from "./ThemeToggle";

type NavLinkKey = keyof Messages["layout"]["nav"]["links"];

/**
 * Anclas de la portada, en el mismo orden que las secciones. Pocas a propósito
 * (ley de Hick): seis destinos claros y un único CTA en vez de once enlaces
 * que compiten entre sí. Las demos del laboratorio cuelgan de "lab".
 */
const NAV_LINKS: ReadonlyArray<{ to: string; key: NavLinkKey }> = [
  { to: "/#services", key: "services" },
  { to: "/#experience", key: "experience" },
  { to: "/#projects", key: "projects" },
  { to: "/#lab", key: "lab" },
  { to: "/#skills", key: "skills" },
  { to: "/#about", key: "about" },
];

export function Navbar({ pathname }: { pathname: string }) {
  const { t, href } = useI18n();
  const nav = t.layout.nav;
  const { mobileMenuOpen, setMobileMenuOpen, toggleMobileMenu } = useUiStore();
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();

  const isActive = (to: string) => to === "/blog" && pathname.startsWith("/blog");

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

  return (
    <header
      className={cn(
        "glass fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled ? "border-line" : "border-transparent",
      )}
    >
      <nav
        aria-label={nav.ariaLabel}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <a
          href={href("/")}
          className="group flex items-center gap-2 font-mono text-sm font-semibold tracking-tight"
          aria-label={nav.homeAriaLabel}
        >
          <img
            src="/logo-mark.png"
            alt=""
            width={32}
            height={32}
            // Decorativo: el nombre lo aportan el texto contiguo y el aria-label
            // del enlace. width/height evitan el salto de layout al cargar.
            className="size-8 shrink-0 transition-[filter] duration-300 group-hover:drop-shadow-[0_0_10px_rgb(var(--accent-rgb)/0.5)]"
          />
          <span className="hidden text-muted transition-colors group-hover:text-ink sm:inline">
            elvis<span className="text-accent">.</span>quinteros
          </span>
        </a>

        <ul className="hidden items-center lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <a
                href={href(link.to)}
                aria-current={isActive(link.to) ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-lg px-2.5 py-2 text-sm transition-colors hover:text-ink",
                  isActive(link.to) ? "text-accent" : "text-muted",
                )}
              >
                {nav.links[link.key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher pathname={pathname} />
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <a href={nav.cvHref} download aria-label={nav.cvAriaLabel}>
              <FileDown aria-hidden="true" />
              CV
            </a>
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={href("/#contact")} aria-label={nav.ctaAriaLabel}>
              {nav.cta}
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <Button
            ref={menuButtonRef}
            variant="ghost"
            size="icon"
            className="lg:hidden"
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
        className="absolute inset-x-0 top-16 h-0.5 origin-left bg-gradient-to-r from-accent to-accent2"
      />

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <a
                    href={href(link.to)}
                    aria-current={isActive(link.to) ? "page" : undefined}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-raised hover:text-ink",
                      isActive(link.to) ? "text-accent" : "text-muted",
                    )}
                  >
                    {nav.links[link.key]}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={nav.cvHref}
                  download
                  className="block rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-raised hover:text-ink"
                >
                  {nav.cvMobile}
                </a>
              </li>
              <li className="pt-2">
                <Button asChild className="w-full">
                  <a href={href("/#contact")}>
                    {nav.cta}
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
