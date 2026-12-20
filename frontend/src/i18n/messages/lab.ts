import { defineMessages } from "@/i18n/define";

/** Introducción e índice del laboratorio de demos en vivo. */
export const lab = defineMessages({
  es: {
    ariaLabel: "Laboratorio",
    heading: {
      eyebrow: "05 · laboratorio",
      title: "Cinco sistemas desplegados que puedes probar ahora",
      description:
        "No son capturas: cada demo corre en producción en este mismo servidor. Ábrelas, pruébalas y mira cómo están construidas.",
    },
    indexAriaLabel: "Demos del laboratorio",
    counter: "demo",
    next: "Siguiente demo",
    prev: "Anterior",
    hint: "← → para cambiar de demo",
    items: {
      aml: "Agentes IA · MLOps",
      holo: "Realidad aumentada",
      anime: "RAG · LLMOps",
      stocknova: "Inventario full-stack",
      blog: "Blog full-stack",
    },
  },
  en: {
    ariaLabel: "Lab",
    heading: {
      eyebrow: "05 · lab",
      title: "Five deployed systems you can try right now",
      description:
        "Not screenshots: every demo runs in production on this same server. Open them, try them and see how they're built.",
    },
    indexAriaLabel: "Lab demos",
    counter: "demo",
    next: "Next demo",
    prev: "Previous",
    hint: "← → to switch demos",
    items: {
      aml: "AI agents · MLOps",
      holo: "Augmented reality",
      anime: "RAG · LLMOps",
      stocknova: "Full-stack inventory",
      blog: "Full-stack blog",
    },
  },
});
