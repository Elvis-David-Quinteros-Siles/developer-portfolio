import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, FileDown, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";
import { useUiStore } from "@/store/ui";

/**
 * Barra inferior fija en móvil: aparece al dejar atrás la portada y se oculta
 * cuando el formulario de contacto o el pie ya están en pantalla (no tiene
 * sentido invitar a ir donde ya se está). En escritorio el CTA vive en la navbar.
 */
export function StickyCta() {
  const { t, href } = useI18n();
  const m = t.conversion.sticky;
  const openAssistant = useUiStore((s) => s.openAssistant);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const contact = document.getElementById("contact");
    const footer = document.querySelector("footer");
    if (!hero || !contact) return;

    let pastHero = false;
    let atContact = false;
    // Tras el formulario viene el pie, que ya tiene sus enlaces: la barra lo taparía
    let atFooter = false;
    const update = () => setVisible(pastHero && !atContact && !atFooter);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) pastHero = !entry.isIntersecting;
        if (entry.target === contact) atContact = entry.isIntersecting;
        if (entry.target === footer) atFooter = entry.isIntersecting;
      }
      update();
    });
    observer.observe(hero);
    observer.observe(contact);
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label={m.ariaLabel}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="glass fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 sm:hidden"
        >
          <Button asChild variant="outline" size="icon" className="size-11 shrink-0">
            <a href={t.layout.nav.cvHref} download aria-label={t.layout.nav.cvAriaLabel}>
              <FileDown aria-hidden="true" />
            </a>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-11 shrink-0 border-accent/40 text-accent"
            onClick={() => openAssistant("question")}
            aria-label={t.assistant.title}
          >
            <Sparkles aria-hidden="true" />
          </Button>
          <Button asChild size="lg" className="flex-1">
            <a href={href("/#contact")}>
              {m.cta}
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
