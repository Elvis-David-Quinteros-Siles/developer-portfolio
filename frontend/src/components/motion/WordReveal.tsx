import { motion, type Variants } from "framer-motion";
import { Fragment, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";

const container: Variants = {
  hidden: {},
  show: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
};

const word: Variants = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

interface WordRevealProps {
  /** Texto normal y, opcional, el remate destacado (se pinta en <em>). */
  text: string;
  highlight?: string;
  /** "mount" anima al cargar (hero); "view" al entrar en pantalla. */
  trigger?: "mount" | "view";
  /** Con trigger "mount": espera a que sea true (p.ej. a que se abra la intro). */
  ready?: boolean;
  stagger?: number;
}

/**
 * Titular que se revela palabra a palabra subiendo desde una máscara, como en
 * las webs editoriales. El texto completo va también en un span sr-only (SEO
 * y lectores de pantalla lo leen de una pieza) y no hay animación si el
 * usuario pide movimiento reducido.
 */
export function WordReveal({
  text,
  highlight,
  trigger = "view",
  ready = true,
  stagger = 0.045,
}: WordRevealProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ").filter(Boolean);
  const accent = highlight?.split(" ").filter(Boolean) ?? [];

  if (reduced) {
    return (
      <>
        {text}
        {highlight && (
          <>
            {" "}
            <em>{highlight}</em>
          </>
        )}
      </>
    );
  }

  const renderWord = (w: string, key: string): ReactNode => (
    <Fragment key={key}>
      <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
        <motion.span variants={word} className="inline-block">
          {w}
        </motion.span>
      </span>{" "}
    </Fragment>
  );

  const animateProps =
    trigger === "mount"
      ? { animate: ready ? "show" : "hidden" }
      : { whileInView: "show", viewport: { once: true, margin: "-80px" } };

  return (
    <>
      <span className="sr-only">{highlight ? `${text} ${highlight}` : text}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        custom={stagger}
        variants={container}
        {...animateProps}
      >
        {words.map((w, i) => renderWord(w, `w${i}`))}
        {accent.length > 0 && <em>{accent.map((w, i) => renderWord(w, `h${i}`))}</em>}
      </motion.span>
    </>
  );
}
