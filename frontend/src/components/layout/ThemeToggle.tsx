import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { useI18n } from "@/i18n/I18nProvider";
import { getTheme, setTheme, syncTheme, THEME_EVENT, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/**
 * Conmutador claro/oscuro. Los iconos se muestran por CSS según data-theme
 * (lo fija el script inline antes de pintar), así el HTML del servidor ya es
 * correcto y no hay salto al hidratar. El icono anuncia el destino (sol =
 * "pasar a claro"), como en macOS/GitHub, y el aria-label lo dice en texto.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { t } = useI18n();
  const labels = t.layout.themeToggle;
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    setThemeState(getTheme());
    const onTheme = (e: Event) => setThemeState((e as CustomEvent<Theme>).detail);
    window.addEventListener(THEME_EVENT, onTheme);
    const unsync = syncTheme();
    return () => {
      window.removeEventListener(THEME_EVENT, onTheme);
      unsync();
    };
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";
  const label = next === "light" ? labels.toLight : labels.toDark;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        // Teclado (detail 0): sin coordenadas del puntero, se usa el centro del botón
        setTheme(next, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      }}
      className={cn(
        "relative inline-flex size-9 items-center justify-center overflow-hidden rounded-lg border border-line text-muted transition-colors duration-200 hover:border-line-strong hover:bg-raised hover:text-ink",
        className,
      )}
    >
      <Sun
        aria-hidden="true"
        className="absolute size-4 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none dark:rotate-0 dark:scale-100 dark:opacity-100 rotate-90 scale-50 opacity-0"
      />
      <Moon
        aria-hidden="true"
        className="absolute size-4 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none dark:-rotate-90 dark:scale-50 dark:opacity-0 rotate-0 scale-100 opacity-100"
      />
    </button>
  );
}
