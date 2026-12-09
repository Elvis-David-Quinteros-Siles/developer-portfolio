import { LOCALE_META, LOCALES } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { localizePath } from "@/i18n/routing";
import { cn } from "@/lib/utils";

interface Props {
  /** Ruta actual sin prefijo de idioma: el enlace lleva a la misma página. */
  pathname: string;
  className?: string;
}

/**
 * Selector de idioma: enlaces normales (no JS) a la misma página en cada
 * idioma, así funciona sin hidratar y los buscadores descubren las versiones.
 * Conserva el ancla actual (#projects) al cambiar.
 */
export function LanguageSwitcher({ pathname, className }: Props) {
  const { locale, t } = useI18n();

  const keepHash = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.hash) e.currentTarget.hash = window.location.hash;
  };

  return (
    <ul
      aria-label={t.layout.languageSwitcher.ariaLabel}
      className={cn("flex items-center rounded-lg border border-line p-0.5 font-mono text-xs", className)}
    >
      {LOCALES.map((target) => {
        const meta = LOCALE_META[target];
        const active = target === locale;
        return (
          <li key={target}>
            <a
              href={localizePath(pathname, target)}
              hrefLang={meta.htmlLang}
              lang={meta.htmlLang}
              aria-current={active ? "true" : undefined}
              aria-label={active ? meta.nativeName : t.layout.languageSwitcher.switchTo(meta.nativeName)}
              onClick={active ? undefined : keepHash}
              className={cn(
                "block rounded-md px-2 py-1 transition-colors",
                active ? "bg-raised text-accent" : "text-muted hover:text-ink",
              )}
            >
              {meta.shortLabel}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
