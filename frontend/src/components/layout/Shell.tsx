import { QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { useState, type ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { createQueryClient, type QuerySeed } from "@/lib/queryClient";

export interface ShellProps {
  /** Ruta actual (la pasa Astro): marca el enlace activo del Navbar. */
  pathname: string;
  /** Datos ya resueltos en el servidor para los hooks de usePortfolioData. */
  seed: QuerySeed;
}

/**
 * Esqueleto común de cada isla de página: providers, navegación y pie. Cada
 * página de Astro hidrata una sola isla, así que el contexto se monta aquí.
 */
export function Shell({ pathname, seed, children }: ShellProps & { children: ReactNode }) {
  const [queryClient] = useState(() => createQueryClient(seed));

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
        >
          Saltar al contenido
        </a>
        <Navbar pathname={pathname} />
        <main id="main">{children}</main>
        <Footer />
      </MotionConfig>
    </QueryClientProvider>
  );
}
