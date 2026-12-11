import { defineMessages } from "@/i18n/define";

export const certifications = defineMessages({
  es: {
    ariaLabel: "Certificaciones",
    heading: {
      eyebrow: "07 · credenciales",
      title: "Credenciales y formación",
      description:
        "Validación externa de lo que practico a diario y la base académica que la sostiene.",
    },
    columns: { certifications: "Certificaciones", education: "Formación" },
    noExpiry: "sin vencimiento",
    verify: "Verificar",
  },
  en: {
    ariaLabel: "Certifications",
    heading: {
      eyebrow: "07 · credentials",
      title: "Credentials & education",
      description:
        "External validation of what I practice every day, and the academic grounding behind it.",
    },
    columns: { certifications: "Certifications", education: "Education" },
    noExpiry: "no expiration",
    verify: "Verify",
  },
});
