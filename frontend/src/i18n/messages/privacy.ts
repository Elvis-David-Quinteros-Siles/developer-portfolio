import { defineMessages } from "@/i18n/define";

/** Política de privacidad de la app Mis metas (/projects/mis-metas/privacidad). */
export const privacy = defineMessages({
  es: {
    title: "Política de privacidad de Mis metas",
    description: "Qué datos guarda la app Mis metas, para qué los usa y cómo borrarlos.",
    updated: "Última actualización: 27 de diciembre de 2026",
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
        title: "Si olvidas tu contraseña",
        text: "Cuando lo pides, te enviamos un código a tu correo desde nuestro propio servidor. El código vence a los 15 minutos y se guarda cifrado de forma irreversible. No usamos tu correo para publicidad.",
      },
      {
        title: "Para qué los usamos",
        text: "Para que la app funcione y tus datos se sincronicen entre tus teléfonos. No los vendemos, no los usamos para publicidad y no los compartimos, salvo lo que se explica abajo sobre la ayuda de la IA.",
      },
      {
        title: "Si usas la ayuda de la IA",
        text: "Es opcional. Solo cuando pides ideas o tocas «Mejorar con IA», enviamos a Groq, un proveedor de IA de Estados Unidos, lo que escribiste para esa consulta: qué quieres lograr o el texto de la meta, por qué y el momento del día. No enviamos tu correo, tus fotos ni tu historial. Groq no conserva estos textos por defecto, aunque puede guardarlos hasta 30 días para resolver fallos o investigar abusos. No escribas ahí datos personales.",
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
    updated: "Last updated: December 27, 2026",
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
        title: "If you forget your password",
        text: "When you ask for it, we send a code to your email from our own server. The code expires after 15 minutes and is stored irreversibly hashed. We don't use your email for advertising.",
      },
      {
        title: "What we use it for",
        text: "To make the app work and sync your data between your phones. We don't sell it, use it for advertising or share it, except as explained below about AI help.",
      },
      {
        title: "If you use AI help",
        text: "It is optional. Only when you ask for ideas or tap “Mejorar con IA” (Improve with AI), we send Groq, an AI provider in the United States, what you wrote for that request: what you want to achieve or the goal's text, why, and the time of day. We don't send your email, photos or history. Groq doesn't keep these texts by default, although it may store them for up to 30 days to fix failures or investigate abuse. Don't write personal data there.",
      },
      {
        title: "How to delete it",
        text: "In the app, open Ajustes (Settings) and tap “Borrar mi cuenta” (Delete my account). The account and goals are deleted immediately, and photos in the daily cleanup. Backups are removed within about 7 days.",
      },
      { title: "Contact", text: "If you have questions about your data, you can write to me." },
    ],
  },
});
