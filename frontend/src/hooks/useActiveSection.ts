import { useEffect, useState } from "react";

/**
 * Scroll-spy: devuelve qué enlace de la navbar corresponde a lo que se está
 * leyendo. Las secciones que no tienen enlace propio se asignan a su padre
 * (las demos del laboratorio → "lab"); las que no pertenecen a ninguno
 * (portada, recorrido, contacto) no marcan nada.
 *
 * La "línea de lectura" está al 35 % de la altura: la sección que la cruza es
 * la activa. Se recalcula en el scroll con un rAF (como mucho una vez por
 * fotograma) y sin layouts forzados en cadena.
 */
export function useActiveSection(groups: Record<string, readonly string[]>): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const owner = new Map<string, string>();
    for (const [key, ids] of Object.entries(groups)) for (const id of ids) owner.set(id, key);

    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    if (sections.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) {
          // La más interna gana: las secciones anidadas vienen después en el DOM
          current = section.id;
        }
      }
      setActive(current ? (owner.get(current) ?? null) : null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // Los grupos son constantes de módulo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return active;
}
