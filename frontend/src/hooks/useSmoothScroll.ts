import Lenis from "lenis";
import { useEffect } from "react";

import { SCROLL_LOCK_EVENT, SCROLL_TO_EVENT, setLenisActive } from "@/lib/scroll";

/** Altura de la navbar fija: las anclas paran justo debajo. */
const NAV_OFFSET = -72;

/**
 * Scroll con inercia (Lenis) solo donde aporta: ratón o trackpad y sin
 * "reducir movimiento". En táctil se deja el scroll nativo, que ya es suave
 * y que el usuario espera. Lenis mueve el scroll real de la ventana, así que
 * sticky y las animaciones ligadas al scroll siguen funcionando.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const lenis = new Lenis({ duration: 1.15, autoRaf: true });
    setLenisActive(true);

    // Peticiones de la UI (paleta de comandos, "volver arriba", modales)
    const onScrollTo = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id === "top") lenis.scrollTo(0);
      else {
        const target = document.getElementById(id);
        if (target) lenis.scrollTo(target, { offset: NAV_OFFSET });
      }
    };
    const onLock = (e: Event) => {
      if ((e as CustomEvent<boolean>).detail) lenis.stop();
      else lenis.start();
    };
    window.addEventListener(SCROLL_TO_EVENT, onScrollTo);
    window.addEventListener(SCROLL_LOCK_EVENT, onLock);

    // Anclas de esta misma página ("/#contact", "#lab"): se desplaza con
    // Lenis en lugar del salto nativo y se actualiza la URL.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href*='#']");
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: NAV_OFFSET });
      history.pushState(null, "", url.hash);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(SCROLL_TO_EVENT, onScrollTo);
      window.removeEventListener(SCROLL_LOCK_EVENT, onLock);
      setLenisActive(false);
      lenis.destroy();
    };
  }, []);
}
