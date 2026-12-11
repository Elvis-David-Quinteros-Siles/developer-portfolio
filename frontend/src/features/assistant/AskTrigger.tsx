import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { loadAssistantPanel } from "@/features/assistant/contactPrefill";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useI18n } from "@/i18n/I18nProvider";
import { useUiStore } from "@/store/ui";

/**
 * Entrada al asistente en la portada: parece un campo de búsqueda con
 * preguntas de ejemplo que van rotando; al pulsarlo abre el panel.
 */
export function AskTrigger() {
  const { t } = useI18n();
  const m = t.assistant;
  const openAssistant = useUiStore((s) => s.openAssistant);
  const reduced = useReducedMotion();
  const [hint, setHint] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setHint((i) => (i + 1) % m.triggerHints.length), 3200);
    return () => window.clearInterval(id);
  }, [reduced, m.triggerHints.length]);

  return (
    <div className="max-w-xl">
      <button
        type="button"
        onClick={() => openAssistant("question")}
        onPointerEnter={() => void loadAssistantPanel()}
        onFocus={() => void loadAssistantPanel()}
        className="ask-trigger group flex w-full items-center gap-3 rounded-2xl bg-surface/80 py-2 pl-2 pr-3 text-left backdrop-blur transition-colors hover:bg-raised"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent2 text-on-accent shadow-[0_0_20px_rgb(var(--accent-rgb)/0.35)]">
          <Sparkles className="size-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-ink">{m.trigger}</span>
          <span className="relative block h-5 overflow-hidden text-sm text-faint" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={hint}
                className="absolute inset-0 truncate"
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {m.triggerHints[hint]}
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
        <ArrowRight
          className="size-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
          aria-hidden="true"
        />
      </button>
      <button
        type="button"
        onClick={() => openAssistant("job")}
        onPointerEnter={() => void loadAssistantPanel()}
        className="mt-2 inline-flex items-center gap-1.5 px-1 font-mono text-xs text-muted transition-colors hover:text-accent"
      >
        <BriefcaseBusiness className="size-3.5" aria-hidden="true" />
        {m.triggerJob}
        <ArrowRight className="size-3" aria-hidden="true" />
      </button>
    </div>
  );
}
