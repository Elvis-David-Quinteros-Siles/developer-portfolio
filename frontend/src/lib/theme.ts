/**
 * Tema claro/oscuro. Por defecto oscuro (negro azabache, la cara de la marca)
 * sea cual sea el sistema; el botón guarda una elección explícita, y volver al
 * oscuro la borra.
 *
 * El script inline de Base.astro aplica el tema antes del primer pintado
 * (sin parpadeo); este módulo solo gestiona los cambios posteriores.
 */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";
export const THEME_EVENT = "themechange";
const THEME_COLOR: Record<Theme, string> = { dark: "#080b0d", light: "#e3eff7" };

export const DEFAULT_THEME: Theme = "dark";

export function getStoredTheme(): Theme | null {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function apply(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: theme }));
}

/** Aplica sin animar las transiciones de cada componente. */
function applyInstant(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  apply(theme);
  // Forzar estilo antes de reactivar transiciones
  void root.offsetWidth;
  requestAnimationFrame(() => root.classList.remove("theme-switching"));
}

/**
 * Cambia el tema y lo recuerda. `origin` (centro del botón) activa la
 * revelación circular con View Transitions donde exista y el usuario no
 * haya pedido reducir movimiento.
 */
export function setTheme(theme: Theme, origin?: { x: number; y: number }) {
  try {
    if (theme === DEFAULT_THEME) localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* modo privado: el cambio vale para esta página */
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || reduced || typeof document.startViewTransition !== "function") {
    applyInstant(theme);
    return;
  }

  const root = document.documentElement;
  const r = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );
  root.style.setProperty("--vt-x", `${origin.x}px`);
  root.style.setProperty("--vt-y", `${origin.y}px`);
  root.style.setProperty("--vt-r", `${r}px`);
  root.classList.add("theme-switching");
  const vt = document.startViewTransition(() => apply(theme));
  vt.finished.finally(() => root.classList.remove("theme-switching"));
}

/** Sincroniza el tema entre pestañas abiertas. Devuelve el unsubscribe. */
export function syncTheme(): () => void {
  const resolve = () => {
    const next = getStoredTheme() ?? DEFAULT_THEME;
    if (next !== getTheme()) applyInstant(next);
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY || e.key === null) resolve();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener("storage", onStorage);
  };
}
