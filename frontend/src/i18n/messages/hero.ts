import { defineMessages } from "@/i18n/define";

/**
 * Portada. El orden de lectura está pensado para los primeros segundos de una
 * visita: quién (nombre), qué valor aporta (promesa), por qué creerle (cifras
 * verificables) y qué hacer ahora (un único CTA principal). Todas las cifras
 * salen del CV y de la sección de experiencia: nada inventado.
 */
export const hero = defineMessages({
  es: {
    ariaLabel: "Presentación",
    photoAlt: (name: string) => `Foto de ${name}`,
    available: "Disponible para nuevos proyectos",
    remote: "remoto",
    promiseLead: "Backends seguros que llegan a producción",
    promiseHighlight: "y se quedan ahí.",
    pitch:
      "Diseñé y mantengo el inicio de sesión único de la UAGRM: un acceso para 5 sistemas, con 2FA, tokens cifrados y más de 900 pruebas automatizadas. Django, React/Next.js, Go e IA aplicada.",
    primaryCta: "Hablemos de tu proyecto",
    secondaryCta: "Descargar CV",
    reassurance: "Respondo en menos de 48 h · CV en PDF de 2 páginas",
    stats: {
      ariaLabel: "Cifras clave",
      tests: "pruebas automatizadas en el SSO",
      systems: "sistemas conectados al SSO",
      years: "años construyendo software",
      projects: "proyectos documentados aquí",
    },
    stackLabel: "Tecnologías con las que trabajo",
    trustedBy: {
      label: "Software en producción para",
      names: ["UAGRM · DTIC", "Grupo Venado", "Clientes freelance"],
    },
  },
  en: {
    ariaLabel: "Introduction",
    photoAlt: (name: string) => `Photo of ${name}`,
    available: "Available for new projects",
    remote: "remote",
    promiseLead: "Secure backends that reach production",
    promiseHighlight: "and stay there.",
    pitch:
      "I designed and maintain UAGRM's single sign-on: one login for 5 systems, with 2FA, encrypted tokens and 900+ automated tests. Django, React/Next.js, Go and applied AI.",
    primaryCta: "Let's talk about your project",
    secondaryCta: "Download CV",
    reassurance: "I reply within 48 h · 2-page PDF CV",
    stats: {
      ariaLabel: "Key figures",
      tests: "automated tests in the SSO",
      systems: "systems connected to the SSO",
      years: "years building software",
      projects: "projects documented here",
    },
    stackLabel: "Technologies I work with",
    trustedBy: {
      label: "Software in production for",
      names: ["UAGRM · DTIC", "Grupo Venado", "Freelance clients"],
    },
  },
});
