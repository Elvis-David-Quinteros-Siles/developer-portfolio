import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/**
 * `prefers-reduced-motion` sin romper la hidratación. El de framer-motion
 * devuelve `true` ya en el primer render del cliente, mientras que el HTML
 * del servidor se generó con `false`: React detectaba la diferencia (#418) y
 * volvía a renderizar la página entera. Aquí la hidratación usa el valor del
 * servidor y el real llega en el render siguiente.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
