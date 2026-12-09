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
        about: "Sobre mí",
        skills: "Tecnologías",
        experience: "Experiencia",
        projects: "Proyectos",
        mlops: "MLOps",
        ar: "AR",
        ai: "IA",
        inventory: "Inventario",
        blogApp: "Blog app",
        architecture: "Arquitectura",
        contact: "Contacto",
      },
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
        about: "About",
        skills: "Tech stack",
        experience: "Experience",
        projects: "Projects",
        mlops: "MLOps",
        ar: "AR",
        ai: "AI",
        inventory: "Inventory",
        blogApp: "Blog app",
        architecture: "Architecture",
        contact: "Contact",
      },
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
    footer: {
      builtWith: "React · Go · Django · GraphQL · PostgreSQL · Docker — designed and built from scratch",
      ariaLabel: "Footer links",
      githubProjects: "GitHub (projects)",
      sendEmail: "Send email",
    },
  },
});
