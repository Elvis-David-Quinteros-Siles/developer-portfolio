import { ArrowUp, ArrowUpRight, Clock, FileDown, Github, Linkedin, Mail, Search } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { useShortcutLabel } from "@/components/layout/CommandPalette";
import { GITHUB_PROJECTS_URL } from "@/content/links";
import { useProfile } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";
import { scrollToSection } from "@/lib/scroll";
import { useUiStore } from "@/store/ui";

const APP_NAME = import.meta.env.VITE_APP_NAME ?? "Portfolio";
const TIME_ZONE = "America/La_Paz";

/** Hora de Santa Cruz, solo en cliente (en el servidor sería otra hora y otro huso). */
function useLocalTime(locale: string) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: TIME_ZONE,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [locale]);
  return time;
}

function FooterLink({
  href,
  icon,
  children,
  external,
  download,
}: {
  href: string;
  icon?: ReactNode;
  children: ReactNode;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      download={download || undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group inline-flex items-center gap-2.5 py-1 text-sm text-muted transition-colors hover:text-ink"
    >
      {icon && (
        <span className="text-faint transition-colors group-hover:text-accent" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {external && (
        <ArrowUpRight
          className="size-3.5 text-faint opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
    </a>
  );
}

/**
 * Pie: cierre útil, no solo decorativo. Mapa del sitio para quien llega al
 * final sin encontrar algo, enlaces con nombre (no iconos ambiguos), la hora
 * local para coordinar en remoto y un atajo a la paleta y al inicio.
 */
export function Footer() {
  const { t, href, locale } = useI18n();
  const footer = t.layout.footer;
  const nav = t.layout.nav;
  const { data: profile } = useProfile();
  const setPaletteOpen = useUiStore((s) => s.setPaletteOpen);
  const shortcut = useShortcutLabel();
  const time = useLocalTime(locale);
  const year = new Date().getFullYear();

  const backToTop = () => {
    scrollToSection("top");
    // El foco sube con la vista: el siguiente Tab empieza en la navbar
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  };

  const sections: Array<[string, string]> = [
    ["/#services", nav.links.services],
    ["/#experience", nav.links.experience],
    ["/#projects", nav.links.projects],
    ["/#lab", nav.links.lab],
    ["/#skills", nav.links.skills],
    ["/#about", nav.links.about],
    ["/blog", footer.blog],
    ["/#contact", footer.contact],
  ];

  return (
    <footer className="overflow-hidden border-t border-line bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            {/* Una variante por tema (el texto del logo es crema): con lazy, la oculta no se descarga */}
            <img
              src="/logo-edqs.webp"
              alt="EDQS Technologies"
              width={220}
              height={167}
              loading="lazy"
              className="hidden h-auto w-[170px] opacity-90 dark:block"
            />
            <img
              src="/logo-edqs-light.webp"
              alt="EDQS Technologies"
              width={220}
              height={167}
              loading="lazy"
              className="h-auto w-[170px] dark:hidden"
            />
            <p className="mt-5 text-pretty text-sm leading-relaxed text-muted">{footer.tagline}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-mono text-[0.7rem] text-success">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-success" />
              </span>
              {t.hero.available}
            </p>
            <p className="mt-3 flex min-h-5 items-center gap-2 font-mono text-xs text-faint">
              <Clock className="size-3.5" aria-hidden="true" />
              {time ? footer.localTime(time) : null}
            </p>
          </div>

          <nav aria-label={footer.navTitle}>
            <h2 className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint">
              {footer.navTitle}
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
              {sections.map(([to, label]) => (
                <li key={to}>
                  <FooterLink href={href(to)}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={footer.ariaLabel}>
            <h2 className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint">
              {footer.connectTitle}
            </h2>
            <ul>
              {profile.github_url && (
                <li>
                  <FooterLink href={profile.github_url} external icon={<Github className="size-4" />}>
                    {footer.github}
                  </FooterLink>
                </li>
              )}
              <li>
                <FooterLink href={GITHUB_PROJECTS_URL} external icon={<Github className="size-4" />}>
                  {footer.githubProjects}
                </FooterLink>
              </li>
              {profile.linkedin_url && (
                <li>
                  <FooterLink href={profile.linkedin_url} external icon={<Linkedin className="size-4" />}>
                    {footer.linkedin}
                  </FooterLink>
                </li>
              )}
              <li>
                <FooterLink href={`mailto:${profile.email}`} icon={<Mail className="size-4" />}>
                  {footer.email}
                </FooterLink>
              </li>
              <li>
                <FooterLink href={nav.cvHref} download icon={<FileDown className="size-4" />}>
                  {footer.cv}
                </FooterLink>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs text-muted">
              © {year} {profile.full_name} — {APP_NAME}
            </p>
            <p className="mt-1 text-xs text-faint">{footer.builtWith}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink sm:inline-flex"
            >
              <Search className="size-3.5" aria-hidden="true" />
              {footer.paletteHint}
              <kbd className="font-mono text-[0.65rem] text-faint">{shortcut}</kbd>
            </button>
            <button
              type="button"
              onClick={backToTop}
              className="group inline-flex items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              <ArrowUp
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              {footer.backToTop}
            </button>
          </div>
        </div>
      </div>

      {/* Firma: la marca a todo el ancho, recortada por abajo, como cierre.
       * Mono espaciada como el wordmark del header y del logo. */}
      <div aria-hidden="true" className="overflow-hidden">
        <p className="footer-sheen mx-auto max-w-[100rem] select-none whitespace-nowrap bg-clip-text px-4 text-center font-mono text-[24vw] font-bold leading-[0.8] tracking-[0.12em] text-transparent [margin-bottom:-0.1em] [padding-left:calc(1rem+0.12em)] lg:text-[20rem]">
          EDQS
        </p>
      </div>
    </footer>
  );
}
