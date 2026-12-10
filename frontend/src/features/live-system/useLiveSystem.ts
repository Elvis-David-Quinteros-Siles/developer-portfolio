import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { probeSystem, type SystemProbe } from "@/features/live-system/probe";

const PROBE_INTERVAL_MS = 20_000;

/**
 * Estado vivo compartido por el hero y el recorrido (misma query → una sola
 * sonda). Solo corre en el navegador y se detiene con la pestaña oculta.
 */
export function useLiveSystem() {
  return useQuery<SystemProbe>({
    queryKey: ["live-system"],
    queryFn: probeSystem,
    refetchInterval: PROBE_INTERVAL_MS,
    refetchIntervalInBackground: false,
    staleTime: PROBE_INTERVAL_MS / 2,
    retry: false,
  });
}

/** Segundos desde la última medición, refrescado cada segundo. */
export function useSecondsSince(timestamp: number | undefined): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return timestamp ? Math.max(0, Math.round((now - timestamp) / 1000)) : 0;
}
