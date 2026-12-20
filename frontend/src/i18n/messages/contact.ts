import { defineMessages } from "@/i18n/define";

/** Sección de contacto: textos, formulario y mensajes de validación. */
export const contact = defineMessages({
  es: {
    ariaLabel: "Contacto",
    eyebrow: "09 · contacto",
    title: "Construyamos algo que dure",
    description:
      "¿Un proyecto, una vacante o una duda de arquitectura? Respondo en menos de 48h.",
    intro:
      "El mensaje viaja por la plataforma completa: gateway con rate limiting, validación en Go, persistencia en Django y notificación asíncrona vía Celery. Sí, un formulario de contacto con arquitectura de microservicios — este portfolio predica con el ejemplo.",
    remoteFriendly: "remoto friendly",
    emailLabel: "Escríbeme directamente",
    copyEmail: "Copiar email",
    copied: "¡Copiado!",
    success: {
      title: "Mensaje enviado",
      body: "Gracias por escribir. Tu mensaje ya está en la cola — te responderé pronto.",
      sendAnother: "Enviar otro mensaje",
    },
    fields: {
      name: { label: "Nombre", placeholder: "Tu nombre" },
      email: { label: "Email", placeholder: "tu@email.com" },
      subject: { label: "Asunto", placeholder: "¿De qué quieres hablar?" },
      message: { label: "Mensaje", placeholder: "Cuéntame sobre tu proyecto o propuesta…" },
      honeypot: "No rellenes este campo",
    },
    validation: {
      nameMin: "El nombre debe tener al menos 2 caracteres",
      nameMax: "El nombre no puede superar 120 caracteres",
      email: "Introduce un email válido",
      subjectMin: "El asunto debe tener al menos 3 caracteres",
      subjectMax: "El asunto no puede superar 200 caracteres",
      messageMin: "El mensaje debe tener al menos 10 caracteres",
      messageMax: "El mensaje no puede superar 5000 caracteres",
    },
    errors: {
      rateLimited:
        "Has enviado demasiados mensajes en poco tiempo. El rate limit del gateway está haciendo su trabajo — espera un minuto y vuelve a intentarlo.",
      generic: (email: string) =>
        `No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente a ${email}.`,
    },
    sending: "Enviando…",
    submit: "Enviar mensaje",
    privacyNote: "Te respondo personalmente. Tu email solo se usa para contestarte.",
  },
  en: {
    ariaLabel: "Contact",
    eyebrow: "09 · contact",
    title: "Let's build something that lasts",
    description:
      "A project, a job opening or an architecture question? I reply within 48 hours.",
    intro:
      "Your message travels through the whole platform: a rate-limited gateway, validation in Go, persistence in Django and asynchronous notification via Celery. Yes, a contact form with a microservices architecture — this portfolio practices what it preaches.",
    remoteFriendly: "remote-friendly",
    emailLabel: "Email me directly",
    copyEmail: "Copy email",
    copied: "Copied!",
    success: {
      title: "Message sent",
      body: "Thanks for reaching out. Your message is already in the queue — I'll get back to you soon.",
      sendAnother: "Send another message",
    },
    fields: {
      name: { label: "Name", placeholder: "Your name" },
      email: { label: "Email", placeholder: "you@email.com" },
      subject: { label: "Subject", placeholder: "What would you like to talk about?" },
      message: { label: "Message", placeholder: "Tell me about your project or proposal…" },
      honeypot: "Do not fill in this field",
    },
    validation: {
      nameMin: "Name must be at least 2 characters long",
      nameMax: "Name cannot exceed 120 characters",
      email: "Enter a valid email address",
      subjectMin: "Subject must be at least 3 characters long",
      subjectMax: "Subject cannot exceed 200 characters",
      messageMin: "Message must be at least 10 characters long",
      messageMax: "Message cannot exceed 5000 characters",
    },
    errors: {
      rateLimited:
        "You've sent too many messages in a short time. The gateway's rate limit is doing its job — wait a minute and try again.",
      generic: (email: string) =>
        `The message couldn't be sent. Please try again or email me directly at ${email}.`,
    },
    sending: "Sending…",
    submit: "Send message",
    privacyNote: "I reply personally. Your email is only used to answer you.",
  },
});
