import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CountUpProps {
  value: number;
  /** Texto tras la cifra, p.ej. "+". */
  suffix?: string;
  duration?: number;
}

/**
 * Cifra que cuenta desde 0 al entrar en pantalla. El HTML del servidor ya
 * lleva el valor final (sin JS, con lector de pantalla o con movimiento
 * reducido se ve la cifra real); la animación solo reescribe el texto.
 */
export function CountUp({ value, suffix = "", duration = 1.4 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduced) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, suffix, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
