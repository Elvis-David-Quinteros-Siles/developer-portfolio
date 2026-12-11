import { Languages as LanguagesIcon } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { useI18n } from "@/i18n/I18nProvider";

/** Idiomas y nivel; se muestra al final de la sección de Educación. */
export function Languages() {
  const { t } = useI18n();
  const { title, items } = t.languages;

  return (
    <Reveal className="mt-12">
      <h3 className="flex items-center gap-2 font-mono text-sm text-accent2">
        <LanguagesIcon className="size-4" aria-hidden="true" />
        {title}
      </h3>
      <ul className="mt-4 flex flex-wrap gap-3">
        {items.map((lang) => (
          <li
            key={lang.name}
            className="rounded-lg border border-line bg-surface/40 px-4 py-2.5 text-sm"
          >
            <span className="font-semibold text-ink">{lang.name}</span>
            <span className="text-muted"> · {lang.level}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
