import { Reveal } from "@/components/motion/Reveal";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { WordReveal } from "@/components/motion/WordReveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Etiqueta en mono. Con número ("02 · stack") se muestra como índice. */
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  /** "md" para subsecciones (las demos dentro del laboratorio). */
  size?: "lg" | "md";
}

/** "02 · stack" → { index: "02", label: "stack" }; sin número, todo es label. */
function splitEyebrow(eyebrow: string): { index?: string; label: string } {
  const match = /^(\d{2})\s*·\s*(.+)$/.exec(eyebrow);
  const [, index, label] = match ?? [];
  return index && label ? { index, label } : { label: eyebrow };
}

/**
 * Encabezado de sección editorial: índice + filete dorado + etiqueta en mono,
 * titular en serif de display y entradilla. Sin parallax: el texto que se lee
 * no debe moverse con el scroll.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  size = "lg",
}: SectionHeadingProps) {
  const { index, label } = splitEyebrow(eyebrow);
  // En escritorio, el titular y la entradilla van lado a lado (composición
  // editorial): llena el ancho y la página gana ritmo y altura.
  const split = size === "lg" && Boolean(description);

  return (
    <Reveal
      className={cn(
        "relative mb-12 max-w-3xl lg:mb-14",
        split &&
          "lg:grid lg:max-w-none lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-x-16",
        className,
      )}
    >
      <div>
        <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
          {index && <span className="text-accent">{index}</span>}
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-accent2 to-transparent" />
          <ScrambleText text={label} className="text-accent2" />
        </p>
        <h2
          className={cn(
            "font-display text-balance text-ink",
            size === "lg" ? "text-[2.6rem] sm:text-6xl" : "text-4xl sm:text-5xl",
            // Después del tamaño: tailwind-merge descarta un leading anterior a un text-*
            "leading-[1.02]",
          )}
        >
          <WordReveal text={title} />
        </h2>
      </div>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted",
            split && "lg:mt-0 lg:border-l lg:border-line-strong lg:pb-1.5 lg:pl-8 lg:text-[1.05rem]",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
