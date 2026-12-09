import { defineMessages } from "@/i18n/define";

/** Sobre mí: trayectoria, filosofía y pilares de trabajo. */
export const about = defineMessages({
  es: {
    ariaLabel: "Sobre mí",
    heading: {
      eyebrow: "01 · sobre mí",
      title: "Historia y filosofía",
      description:
        "De la docencia y el trabajo freelance al SSO institucional de la UAGRM en producción.",
    },
    story:
      "Empecé como auxiliar de cátedra y desarrollador freelance, pasé por el ERP corporativo de Grupo Venado y hoy, en el DTIC de la UAGRM, soy el responsable del inicio de sesión único que da acceso a sus sistemas, junto con la infraestructura compartida y una librería base sobre la que se construyen los nuevos.",
    philosophyCaption: "— filosofía de trabajo",
    pillars: {
      specialties: {
        title: "Especialidades",
        text: "Backend con Django y React/Next.js, seguridad de aplicaciones (SSO, 2FA, tokens cifrados), arquitecturas por eventos e integración de agentes de IA y LLMs (RAG, LangChain).",
      },
      approach: {
        title: "Cómo trabajo",
        text: "Pruebas automatizadas como red de seguridad (más de 900 en el SSO), desarrollo asistido por agentes de IA y despliegues reproducibles con Docker.",
      },
      goal: {
        title: "Objetivo",
        text: "Construir sistemas seguros y observables que otros equipos puedan reutilizar: una plataforma común sobre la que nacen los siguientes sistemas.",
      },
    },
  },
  en: {
    ariaLabel: "About me",
    heading: {
      eyebrow: "01 · about me",
      title: "Background and philosophy",
      description:
        "From teaching and freelance work to UAGRM's institutional SSO running in production.",
    },
    story:
      "I started as a teaching assistant and freelance developer, then worked on Grupo Venado's corporate ERP. Today, at UAGRM's DTIC, I own the single sign-on that gives access to its systems, along with the shared infrastructure and a base library new systems are built on.",
    philosophyCaption: "— working philosophy",
    pillars: {
      specialties: {
        title: "Specialties",
        text: "Backend with Django and React/Next.js, application security (SSO, 2FA, encrypted tokens), event-driven architectures and integration of AI agents and LLMs (RAG, LangChain).",
      },
      approach: {
        title: "How I work",
        text: "Automated tests as a safety net (900+ in the SSO), AI-agent-assisted development and reproducible deployments with Docker.",
      },
      goal: {
        title: "Goal",
        text: "Build secure, observable systems other teams can reuse: a common platform the next systems grow from.",
      },
    },
  },
});
