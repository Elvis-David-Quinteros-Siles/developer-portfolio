import { defineMessages } from "@/i18n/define";

/** Esqueleto común: metadatos SEO, navegación, selector de idioma y pie. */
export const layout = defineMessages({
  es: {
    meta: {
      title: "Elvis Quinteros — Backend Engineer · Software Architect · DevOps",
      description:
        "Portfolio de Elvis Quinteros: ingeniería backend, arquitectura de software (Clean Architecture, DDD, microservicios) y DevOps (Docker, Kubernetes, CI/CD).",
      /** Imagen Open Graph por defecto (la genera scripts/generate-og.mjs). */
      ogImage: "/og.png",
    },
    skipToContent: "Saltar al contenido",
    nav: {
      ariaLabel: "Navegación principal",
      homeAriaLabel: "Elvis Quinteros — inicio",
      links: {
        services: "Servicios",
        experience: "Experiencia",
        projects: "Proyectos",
        lab: "Laboratorio",
        skills: "Stack",
        about: "Sobre mí",
      },
      /** CTA principal: siempre visible y del único color de acción. */
      cta: "Hablemos",
      ctaAriaLabel: "Ir al formulario de contacto",
      cvHref: "/cv.pdf",
      cvAriaLabel: "Descargar CV en PDF",
      cvMobile: "Descargar CV",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    languageSwitcher: {
      ariaLabel: "Idioma",
      switchTo: (language: string) => `Ver esta página en ${language}`,
    },
    themeToggle: {
      toLight: "Cambiar a modo claro",
      toDark: "Cambiar a modo oscuro",
    },
    footer: {
      builtWith:
        "React · Go · Django · GraphQL · PostgreSQL · Docker — diseñado y construido desde cero",
      ariaLabel: "Enlaces del pie",
      githubProjects: "GitHub (proyectos)",
      sendEmail: "Enviar email",
    },
  },
  en: {
    meta: {
      title: "Elvis Quinteros — Backend Engineer · Software Architect · DevOps",
      description:
        "Elvis Quinteros' portfolio: backend engineering, software architecture (Clean Architecture, DDD, microservices) and DevOps (Docker, Kubernetes, CI/CD).",
      ogImage: "/og-en.png",
    },
    skipToContent: "Skip to content",
    nav: {
      ariaLabel: "Main navigation",
      homeAriaLabel: "Elvis Quinteros — home",
      links: {
        services: "Services",
        experience: "Experience",
        projects: "Projects",
        lab: "Lab",
        skills: "Stack",
        about: "About",
      },
      cta: "Let's talk",
      ctaAriaLabel: "Go to the contact form",
      cvHref: "/cv-en.pdf",
      cvAriaLabel: "Download CV as PDF",
      cvMobile: "Download CV",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    languageSwitcher: {
      ariaLabel: "Language",
      switchTo: (language: string) => `View this page in ${language}`,
    },
    themeToggle: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    footer: {
      builtWith: "React · Go · Django · GraphQL · PostgreSQL · Docker — designed and built from scratch",
      ariaLabel: "Footer links",
      githubProjects: "GitHub (projects)",
      sendEmail: "Send email",
    },
  },
});
