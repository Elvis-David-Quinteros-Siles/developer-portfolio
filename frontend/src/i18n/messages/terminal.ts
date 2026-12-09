import { defineMessages } from "@/i18n/define";

/** Terminal interactiva del hero: ayuda, respuestas de cada comando y accesibilidad. */
export const terminal = defineMessages({
  es: {
    ariaLabel:
      "Terminal interactiva: haz click o pulsa Tab hasta el campo de comandos y escribe 'help'",
    inputAriaLabel:
      "Entrada de comandos de la terminal. Escribe help y pulsa Enter para ver los comandos disponibles",
    placeholder: "escribe 'help'…",
    clickToInteract: "click para interactuar",
    activated: "modo interactivo activado — escribe 'help' para ver los comandos",
    help: {
      title: "comandos disponibles:",
      commands: {
        help: "esta ayuda",
        whoami: "quién está detrás de esto",
        skills: "top tecnologías",
        projects: "lista de proyectos",
        open: "abre el detalle de un proyecto",
        contact: "ir al formulario de contacto",
        cv: "descargar el CV en PDF",
        clear: "limpiar la pantalla",
      },
    },
    skills: {
      years: (n: number) => `${n} ${n === 1 ? "año" : "años"}`,
      more: "→ lista completa en la sección Tecnologías",
    },
    projectsHint: "→ usa: open <slug>",
    open: {
      usage: "uso: open <slug> — mira 'projects' para los slugs",
      opening: (path: string) => `abriendo ${path} …`,
      notFound: (slug: string) => `proyecto no encontrado: ${slug} — prueba 'projects'`,
    },
    scrollingToContact: "desplazando al formulario de contacto…",
    downloadingCv: (file: string) => `descargando ${file}…`,
    commandNotFound: (name: string) => `comando no encontrado: ${name} — prueba 'help'`,
  },
  en: {
    ariaLabel: "Interactive terminal: click or Tab to the command field and type 'help'",
    inputAriaLabel:
      "Terminal command input. Type help and press Enter to see the available commands",
    placeholder: "type 'help'…",
    clickToInteract: "click to interact",
    activated: "interactive mode on — type 'help' to see the commands",
    help: {
      title: "available commands:",
      commands: {
        help: "this help",
        whoami: "who is behind this",
        skills: "top technologies",
        projects: "list projects",
        open: "open a project's details",
        contact: "go to the contact form",
        cv: "download the CV as PDF",
        clear: "clear the screen",
      },
    },
    skills: {
      years: (n: number) => `${n} ${n === 1 ? "year" : "years"}`,
      more: "→ full list in the Tech stack section",
    },
    projectsHint: "→ usage: open <slug>",
    open: {
      usage: "usage: open <slug> — see 'projects' for slugs",
      opening: (path: string) => `opening ${path} …`,
      notFound: (slug: string) => `project not found: ${slug} — try 'projects'`,
    },
    scrollingToContact: "scrolling to the contact form…",
    downloadingCv: (file: string) => `downloading ${file}…`,
    commandNotFound: (name: string) => `command not found: ${name} — try 'help'`,
  },
});
