import { useMemo } from "react";

import { useSkillCategories } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * Cinta infinita con el stack real (sale de las categorías de skills, por
 * nivel). Decorativa para la vista; para lectores de pantalla es una lista
 * normal. Se pausa al pasar el ratón y queda quieta con movimiento reducido.
 */
export function StackMarquee() {
  const { t } = useI18n();
  const { data: categories } = useSkillCategories();

  const names = useMemo(() => {
    const all = categories
      .flatMap((c) => c.skills)
      .sort((a, b) => b.level - a.level)
      .map((s) => s.name.replace(/\s*\(.*\)$/, ""))
      // Solo nombres de tecnología; las prácticas largas ("Desarrollo asistido
      // por agentes") rompen el ritmo de la cinta.
      .filter((name) => name.split(" ").length <= 2 && name.length <= 18);
    return [...new Set(all)].slice(0, 22);
  }, [categories]);

  if (names.length < 6) return null;

  const row = (hidden: boolean) => (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : t.hero.stackLabel}
    >
      {names.map((name) => (
        <li key={name} className="flex items-center whitespace-nowrap">
          <span className="font-display px-7 text-3xl text-ink/55 transition-colors hover:text-accent sm:text-4xl">
            {name}
          </span>
          <span aria-hidden="true" className="text-accent/60">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee relative overflow-hidden border-y border-line bg-surface/40 py-6">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
