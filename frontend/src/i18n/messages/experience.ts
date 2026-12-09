import { defineMessages } from "@/i18n/define";

export const experience = defineMessages({
  es: {
    ariaLabel: "Experiencia profesional",
    heading: {
      eyebrow: "01 · trayectoria",
      title: "Experiencia",
      description: "Roles, impacto medible y las tecnologías que lo hicieron posible.",
    },
    current: "actual",
    showMore: (n: number) => (n === 1 ? "Ver 1 logro más" : `Ver ${n} logros más`),
  },
  en: {
    ariaLabel: "Professional experience",
    heading: {
      eyebrow: "01 · career",
      title: "Experience",
      description: "Roles, measurable impact and the technologies that made it possible.",
    },
    current: "current",
    showMore: (n: number) => (n === 1 ? "Show 1 more achievement" : `Show ${n} more achievements`),
  },
});
