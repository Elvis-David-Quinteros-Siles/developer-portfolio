import { defineMessages } from "@/i18n/define";

/** Política de privacidad de la app Mis metas (/projects/mis-metas/privacidad). */
export const privacy = defineMessages({
  es: {
    title: "Política de privacidad de Mis metas",
    description: "Qué datos guarda la app Mis metas, para qué los usa y cómo borrarlos.",
    updated: "Última actualización: 26 de diciembre de 2026",
    back: "Mis metas",
    contact: "Escríbeme desde el formulario de contacto",
    sections: [
      {
        title: "Qué guardamos",
        text: "Tu correo, tu contraseña cifrada de forma irreversible (si usas una), tu zona horaria, tus metas, tus registros diarios y las fotos que añadas. El servidor también guarda registros técnicos, como la dirección IP, para proteger el servicio.",
      },
      {
        title: "Si entras con Google",
        text: "Usamos tu correo y un identificador de tu cuenta, solo para reconocerte. No accedemos a tus contactos, tu Drive ni tus mensajes.",
      },
      {
        title: "Para qué los usamos",
        text: "Para que la app funcione y tus datos se sincronicen entre tus teléfonos. No los vendemos, no los usamos para publicidad y no los compartimos.",
      },
      {
        title: "Cómo borrarlos",
        text: "En la app, entra en Ajustes y toca «Borrar mi cuenta». La cuenta y las metas se borran al momento, y las fotos en la limpieza diaria. Las copias de seguridad se eliminan en unos 7 días.",
      },
      { title: "Contacto", text: "Si tienes preguntas sobre tus datos, puedes escribirme." },
    ],
  },
  en: {
    title: "Mis metas privacy policy",
    description: "What data the Mis metas app stores, what it is used for and how to delete it.",
    updated: "Last updated: December 26, 2026",
    back: "Mis metas",
    contact: "Write to me through the contact form",
    sections: [
      {
        title: "What we store",
        text: "Your email, your irreversibly hashed password (if you use one), your time zone, your goals, your daily records and the photos you add. The server also keeps technical logs, such as the IP address, to protect the service.",
      },
      {
        title: "If you sign in with Google",
        text: "We use your email and an identifier of your account, only to recognize you. We don't access your contacts, your Drive or your messages.",
      },
      {
        title: "What we use it for",
        text: "To make the app work and sync your data between your phones. We don't sell it, use it for advertising or share it.",
      },
      {
        title: "How to delete it",
        text: "In the app, open Ajustes (Settings) and tap “Borrar mi cuenta” (Delete my account). The account and goals are deleted immediately, and photos in the daily cleanup. Backups are removed within about 7 days.",
      },
      { title: "Contact", text: "If you have questions about your data, you can write to me." },
    ],
  },
});
