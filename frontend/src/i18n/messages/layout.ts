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
        blog: "Blog",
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
      navTitle: "Navegar",
      connectTitle: "Conectar",
      github: "GitHub personal",
      linkedin: "LinkedIn",
      email: "Email",
      cv: "CV en PDF",
      blog: "Blog",
      contact: "Contacto",
      tagline: "Backends seguros, IA aplicada y plataformas que se sostienen en producción.",
      /** Hora local: ayuda a quien contrata en remoto a calcular el solape horario. */
      localTime: (time: string) => `${time} en Santa Cruz, Bolivia (GMT−4)`,
      backToTop: "Volver arriba",
      paletteHint: "Navega todo el sitio con",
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
        blog: "Blog",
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
      navTitle: "Explore",
      connectTitle: "Connect",
      github: "Personal GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      cv: "CV as PDF",
      blog: "Blog",
      contact: "Contact",
      tagline: "Secure backends, applied AI and platforms that hold up in production.",
      localTime: (time: string) => `${time} in Santa Cruz, Bolivia (GMT−4)`,
      backToTop: "Back to top",
      paletteHint: "Navigate the whole site with",
    },
  },
});
