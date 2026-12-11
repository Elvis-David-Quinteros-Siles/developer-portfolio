import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_-=+*#";
const DURATION_MS = 750;

/**
 * Texto que se "descifra" carácter a carácter la primera vez que entra en
 * pantalla, como una terminal resolviendo. El servidor pinta el texto final
 * (sin parpadeo ni desajuste de hidratación) y los lectores de pantalla leen
 * siempre el texto real; sin animación con movimiento reducido.
 */
export function ScrambleText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!inView || reduced) {
      setShown(text);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION_MS);
      // Cada carácter se fija cuando el progreso pasa su posición (izq → der).
      const fixed = Math.floor(p * text.length);
      setShown(
        Array.from(text, (ch, i) =>
          i < fixed || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        ).join(""),
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, text]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
