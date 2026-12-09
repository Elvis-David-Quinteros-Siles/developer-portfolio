import { defineMessages } from "@/i18n/define";

/**
 * Llamadas a la acción repartidas por la portada: la banda a mitad de página
 * (justo después de las demos, el momento de mayor interés) y la barra fija
 * en móvil. Mismo destino siempre: el formulario de contacto.
 */
export const conversion = defineMessages({
  es: {
    band: {
      ariaLabel: "Propuesta de colaboración",
      eyebrow: "¿y ahora?",
      title: "¿Tu equipo necesita algo así en producción?",
      text: "Cuéntame el problema y te respondo con una propuesta concreta: alcance, arquitectura y plazos. Sin compromiso.",
      primary: "Hablemos de tu proyecto",
      secondary: "Ver el CV completo",
    },
    sticky: {
      ariaLabel: "Accesos rápidos",
      cta: "Hablemos",
    },
  },
  en: {
    band: {
      ariaLabel: "Work together",
      eyebrow: "what's next?",
      title: "Does your team need something like this in production?",
      text: "Tell me the problem and I'll reply with a concrete proposal: scope, architecture and timeline. No strings attached.",
      primary: "Let's talk about your project",
      secondary: "See the full CV",
    },
    sticky: {
      ariaLabel: "Quick actions",
      cta: "Let's talk",
    },
  },
});
