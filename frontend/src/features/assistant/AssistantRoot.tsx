import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";

import { loadAssistantPanel } from "@/features/assistant/contactPrefill";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/ui";

const AssistantPanel = lazy(loadAssistantPanel);

/**
 * Monta el panel del asistente solo la primera vez que se abre (su código,
 * con el render de Markdown, no pesa en la carga inicial) y muestra el botón
 * flotante para abrirlo desde cualquier punto de la página.
 */
export function AssistantRoot({ mobileFab }: { mobileFab: boolean }) {
  const open = useUiStore((s) => s.assistantOpen);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  return (
    <>
      {mounted && (
        <Suspense fallback={null}>
          <AssistantPanel />
        </Suspense>
      )}
      <AssistantFab mobile={mobileFab} />
    </>
  );
}

/** Píldora flotante: aparece al dejar atrás la primera pantalla. */
function AssistantFab({ mobile }: { mobile: boolean }) {
  const { t } = useI18n();
  const open = useUiStore((s) => s.assistantOpen);
  const openAssistant = useUiStore((s) => s.openAssistant);
  const [scrolled, setScrolled] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // En el pie se aparta: tapaba "Volver arriba" y el pie ya enlaza a contacto
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setAtFooter(!!e?.isIntersecting), {
      rootMargin: "0px 0px -80px 0px",
    });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {scrolled && !atFooter && !open && (
        <motion.button
          type="button"
          onClick={() => openAssistant("question")}
          onPointerEnter={() => void loadAssistantPanel()}
          aria-label={t.assistant.title}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "glass fixed bottom-6 right-6 z-40 items-center gap-2 rounded-full border border-accent/40 py-2.5 pl-3 pr-4 text-sm font-medium text-ink shadow-[0_12px_40px_-12px_rgb(var(--accent-rgb)/0.6)] transition-colors hover:border-accent",
            mobile ? "flex max-sm:bottom-[calc(1rem+env(safe-area-inset-bottom))] max-sm:right-4 max-sm:p-3" : "hidden sm:flex",
          )}
        >
          <span className="flex size-6 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent2 text-on-accent">
            <Sparkles className="size-3.5" aria-hidden="true" />
          </span>
          <span className={cn(mobile && "max-sm:sr-only")}>{t.assistant.fab}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
