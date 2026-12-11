/**
 * Puente entre la UI y el scroll suave (Lenis vive dentro de useSmoothScroll).
 * Con Lenis activo los eventos los atiende él; sin Lenis (táctil, movimiento
 * reducido) se usa el scroll nativo.
 */
export const SCROLL_TO_EVENT = "app:scroll-to";
export const SCROLL_LOCK_EVENT = "app:scroll-lock";

let lenisActive = false;
export function setLenisActive(active: boolean) {
  lenisActive = active;
}

/** Desplaza hasta una sección de la página actual y le pasa el foco (lectores de pantalla). */
export function scrollToSection(id: string, { updateHash = true } = {}) {
  const target = id === "top" ? document.body : document.getElementById(id);
  if (!target) return false;

  if (lenisActive) {
    window.dispatchEvent(new CustomEvent(SCROLL_TO_EVENT, { detail: id }));
  } else {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (id === "top") window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  if (id !== "top") {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
  if (updateHash) {
    const url = id === "top" ? location.pathname + location.search : `#${id}`;
    history.pushState(null, "", url);
  }
  return true;
}

/** Bloquea o libera el scroll de la página (diálogos modales). */
export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  window.dispatchEvent(new CustomEvent(SCROLL_LOCK_EVENT, { detail: locked }));
}

/**
 * Desplaza hasta un elemento sin mover el foco ni tocar la URL (cambios de
 * pestaña: el foco debe quedarse en la pestaña para seguir con las flechas).
 */
export function scrollToElement(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenisActive) {
    window.dispatchEvent(new CustomEvent(SCROLL_TO_EVENT, { detail: id }));
  } else {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }
}
