import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState, type PointerEvent } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/i18n/I18nProvider";
import { projectCover as cover } from "@/lib/projectCover";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/api";

/**
 * Índice editorial de proyectos. Con ratón, la captura del proyecto bajo el
 * cursor flota y lo sigue con inercia, inclinándose según la velocidad; en
 * táctil cada fila lleva su miniatura. Cada fila es un enlace normal: sin
 * el efecto, la lista funciona igual.
 */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  const { t, href } = useI18n();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<Project | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });
  const rotate = useTransform(useVelocity(springX), [-2000, 0, 2000], [-10, 0, 10], {
    clamp: true,
  });

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <div onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
      <ol className="border-t border-line">
        {projects.map((project, i) => (
          <li key={project.id} className="border-b border-line">
            <a
              href={href(`/projects/${project.slug}`)}
              aria-label={t.projects.cardAriaLabel(project.title)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(project)}
              onFocus={() => setActive(null)}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-5 transition-colors sm:gap-8 sm:py-6"
            >
              <span className="font-mono text-xs text-faint transition-colors group-hover:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex min-w-0 items-center gap-4">
                <img
                  src={cover(project)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="size-14 shrink-0 rounded-lg border border-line object-cover md:hidden"
                />
                <span className="min-w-0">
                  <span className="font-display block text-balance text-2xl leading-tight text-ink transition-[color,transform] duration-500 group-hover:text-transparent group-hover:[background:linear-gradient(100deg,var(--color-violet),var(--color-accent2))_text] motion-safe:group-hover:translate-x-2 sm:text-[2rem] lg:text-[2.35rem]">
                    {project.title}
                  </span>
                  <span className="mt-1.5 flex flex-wrap items-center gap-2">
                    {project.featured && <Badge variant="accent">{t.projects.featured}</Badge>}
                    <span className="truncate font-mono text-[0.7rem] text-faint">
                      {project.stack.slice(0, 4).join(" · ")}
                    </span>
                  </span>
                </span>
              </span>
              <ArrowUpRight
                className="size-5 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent2 sm:size-7"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ol>

      {/* Vista previa flotante (solo ratón; decorativa) */}
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
          style={{ x: springX, y: springY, rotate }}
        >
          <AnimatePresence>
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className={cn(
                  "absolute left-10 -top-24 aspect-video w-[22rem] overflow-hidden rounded-xl border border-accent/40",
                  "shadow-[0_30px_80px_-20px_rgb(var(--accent-rgb)/0.6),0_0_0_1px_rgb(var(--accent2-rgb)/0.2)]",
                )}
              >
                <img src={cover(active)} alt="" className="size-full object-cover" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
