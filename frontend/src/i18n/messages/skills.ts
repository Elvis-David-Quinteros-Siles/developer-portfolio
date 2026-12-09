import { defineMessages } from "@/i18n/define";

/** Tecnologías: cabecera, pestañas y nivel de cada skill. */
export const skills = defineMessages({
  es: {
    ariaLabel: "Tecnologías",
    heading: {
      eyebrow: "02 · stack",
      title: "Tecnologías",
      description:
        "Herramientas que uso a diario, con nivel real y años de experiencia — sin inflar.",
    },
    tabsAriaLabel: "Categorías de tecnologías",
    years: (n: number) => `${n} ${n === 1 ? "año" : "años"}`,
    levelAriaLabel: (name: string, level: number) => `Nivel de ${name}: ${level} de 5`,
  },
  en: {
    ariaLabel: "Tech stack",
    heading: {
      eyebrow: "02 · stack",
      title: "Tech stack",
      description:
        "Tools I use every day, with honest skill levels and years of experience — no padding.",
    },
    tabsAriaLabel: "Technology categories",
    years: (n: number) => `${n} ${n === 1 ? "year" : "years"}`,
    levelAriaLabel: (name: string, level: number) => `${name} level: ${level} of 5`,
  },
});
