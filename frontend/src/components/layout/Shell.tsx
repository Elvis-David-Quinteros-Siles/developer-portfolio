import { QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { useState, type ReactNode } from "react";

import { CommandPalette } from "@/components/layout/CommandPalette";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AssistantRoot } from "@/features/assistant/AssistantRoot";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useSpotlight } from "@/hooks/useSpotlight";
import type { Locale } from "@/i18n/config";
import { I18nProvider, useI18n } from "@/i18n/I18nProvider";
import { createQueryClient, type QuerySeed } from "@/lib/queryClient";

export interface ShellProps {
  /** Idioma de la página (Astro.locals.locale, lo fija el middleware). */
  locale: Locale;
  /** Ruta actual sin prefijo de idioma: enlace activo y selector de idioma. */
  pathname: string;
  /** Datos ya resueltos en el servidor para los hooks de usePortfolioData. */
  seed: QuerySeed;
}

/**
 * Esqueleto común de cada isla de página: providers, navegación y pie. Cada
 * página de Astro hidrata una sola isla, así que el contexto se monta aquí.
 */
export function Shell({ locale, pathname, seed, children }: ShellProps & { children: ReactNode }) {
  const [queryClient] = useState(() => createQueryClient(seed));

  return (
    <I18nProvider locale={locale}>
      <QueryClientProvider client={queryClient}>
        <MotionConfig reducedMotion="user">
          <Frame pathname={pathname}>{children}</Frame>
        </MotionConfig>
      </QueryClientProvider>
    </I18nProvider>
  );
}

/** Navegación, contenido y pie; separado para poder leer el idioma del contexto. */
function Frame({ pathname, children }: { pathname: string; children: ReactNode }) {
  const { t } = useI18n();
  useSpotlight();
  useSmoothScroll();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
      >
        {t.layout.skipToContent}
      </a>
      <Navbar pathname={pathname} />
      <main id="main">{children}</main>
      <Footer />
      <CommandPalette pathname={pathname} />
      {/* En la portada móvil la barra inferior ya trae el acceso al asistente */}
      <AssistantRoot mobileFab={pathname !== "/"} />
    </>
  );
}
