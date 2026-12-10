import { useEffect, useState } from "react";

import { signalBootDone } from "@/features/live-system/bootSignal";
import { countUp, formatMs } from "@/features/live-system/probe";
import { MEASURED_NODES } from "@/features/live-system/topology";
import { useLiveSystem } from "@/features/live-system/useLiveSystem";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/** Clave de sesión: la intro se ve una vez por visita, no en cada recarga. */
export const BOOT_SEEN_KEY = "boot-intro-seen";
/** Tiempo mínimo en pantalla (para que se lea) y máximo (nunca bloquea). */
const MIN_MS = 1500;
const MAX_MS = 2800;

/**
 * Secuencia de arranque sobre la portada: comprueba de verdad el sistema
 * (la misma sonda del mapa vivo, así el hero ya llega con datos) y se abre.
 * Robusta por diseño: el CSS la retira solo a los 3,4 s aunque falle el JS,
 * un script inline la oculta en visitas repetidas o con movimiento reducido,
 * y cualquier clic o tecla la salta.
 */
export function BootIntro() {
  const { t } = useI18n();
  const m = t.liveSystem;
  const { data: probe } = useLiveSystem();
  const [phase, setPhase] = useState<"run" | "leave" | "gone">("run");
  const [minElapsed, setMinElapsed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.bootSeen) {
      setPhase("gone");
      return;
    }
    try {
      sessionStorage.setItem(BOOT_SEEN_KEY, "1");
    } catch {
      // sin storage: se mostrará también en la próxima visita, sin más
    }
    const min = window.setTimeout(() => setMinElapsed(true), MIN_MS);
    const max = window.setTimeout(() => setPhase("leave"), MAX_MS);
    const skip = () => setPhase("leave");
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("wheel", skip, { once: true, passive: true });
    return () => {
      window.clearTimeout(min);
      window.clearTimeout(max);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("wheel", skip);
    };
  }, []);

  // En cuanto hay medición y pasó el mínimo, se abre la página.
  useEffect(() => {
    if (phase !== "run" || !probe || !minElapsed) return;
    const id = window.setTimeout(() => setPhase("leave"), 450);
    return () => window.clearTimeout(id);
  }, [phase, probe, minElapsed]);

  useEffect(() => {
    if (phase !== "leave") return;
    signalBootDone();
    const id = window.setTimeout(() => setPhase("gone"), 700);
    return () => window.clearTimeout(id);
  }, [phase]);

  if (phase === "gone") return null;

  const up = probe ? countUp(probe.nodes) : 0;
  const total = MEASURED_NODES.length;
  const lines = MEASURED_NODES.filter((id) => id !== "client");

  return (
    <div
      aria-hidden="true"
      className={cn(
        "boot-intro fixed inset-0 z-[90] flex items-center justify-center bg-bg px-6 transition-[opacity,visibility] duration-700",
        phase === "leave" && "invisible opacity-0",
      )}
    >
      <div className="aurora" />
      <div className="relative w-full max-w-sm font-mono text-xs sm:text-sm">
        <img src="/logo-mark.png" alt="" width={40} height={40} className="boot-pop mb-6 size-10" />
        <p className="boot-line text-muted" style={{ animationDelay: "0.1s" }}>
          <span className="text-accent">›</span> {m.boot.connecting}
          <span className="animate-blink">_</span>
        </p>
        <ul className="mt-3 space-y-1.5">
          {lines.map((id, i) => {
            const state = probe?.nodes[id];
            return (
              <li
                key={id}
                className="boot-line flex items-center justify-between gap-4"
                style={{ animationDelay: `${0.25 + i * 0.12}s` }}
              >
                <span className="text-ink">{m.nodes[id].name}</span>
                <span className="mx-2 h-px flex-1 border-t border-dashed border-line-strong" />
                <span
                  className={cn(
                    state === "up" ? "text-success" : state === "down" ? "text-danger" : "text-faint",
                  )}
                >
                  {state === "up" ? "✓ ok" : state === "down" ? "✕" : "···"}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="boot-line mt-4 min-h-[1.25rem] text-accent2" style={{ animationDelay: "0.9s" }}>
          {probe
            ? up === total
              ? m.boot.ready(up, total, formatMs(probe.roundTripMs))
              : m.boot.degraded(up, total)
            : " "}
        </p>
        <p className="boot-line mt-6 text-[0.65rem] uppercase tracking-[0.25em] text-faint" style={{ animationDelay: "1.1s" }}>
          {m.boot.skip} ↵
        </p>
      </div>
    </div>
  );
}
