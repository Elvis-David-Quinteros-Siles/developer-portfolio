import { defineMessages } from "@/i18n/define";

/** Política de privacidad de la app Mis metas (/projects/mis-metas/privacidad). */
export const privacy = defineMessages({
  es: {
    title: "Política de privacidad de Mis metas",
    description: "Qué datos guarda la app Mis metas, para qué los usa y cómo borrarlos.",
    updated: "Última actualización: 1 de enero de 2027",
    back: "Mis metas",
    contact: "Escríbeme desde el formulario de contacto",
    sections: [
      {
        title: "Qué guardamos",
        text: "Tu correo, tu contraseña cifrada de forma irreversible (si usas una), tu zona horaria, tus metas, tus registros diarios, tus planes (metas grandes, tareas, fechas especiales, que pueden nombrar a otras personas, y lo que eliges para mañana), las notas y el ánimo de cada día, el motivo si cuentas por qué un día no puedes, la hora en que cumples una meta (sin los minutos), tus respuestas en la revisión del mes, las cartas que te escribes y cuándo se abren, lo que agregas a «Lo logré» y las fotos que añadas. Las notas, los ánimos, los motivos, las respuestas, las cartas y «Lo logré» son opcionales. Una carta cerrada no se muestra en la app hasta su fecha. Viajan cifrados, pero quien administra el servidor puede leer los textos guardados en la base de datos. El servidor también guarda registros técnicos, como la dirección IP, para proteger el servicio.",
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
        text: "Es opcional y usa Groq, un proveedor de IA de Estados Unidos. Solo cuando pides ideas o tocas «Mejorar con IA» enviamos lo que escribiste para esa consulta: qué quieres lograr o el texto de la meta, por qué y el momento del día. Nunca enviamos tu correo ni tus fotos. Groq no conserva estos textos por defecto, aunque puede guardarlos hasta 30 días para resolver fallos o investigar abusos. No escribas ahí datos personales.",
      },
      {
        title: "Si conversas con Sol",
        text: "Sol, «Mi semana» y «Ordenar mi día» también usan Groq, y solo después de que lo aceptes en la app. Enviamos el texto, los días, el momento del día y el cumplimiento de los últimos 7 días de tus metas activas. Al conversar, también tu mensaje y hasta 10 mensajes anteriores. Para ordenar tu día, solo las metas que te faltan hoy, con esos datos y su duración, si son importantes y si tienen versión mínima, y los minutos que tienes. Aquí no enviamos tu porqué. Tus metas grandes, tareas, fechas especiales, notas, ánimos, motivos, horas, revisiones, cartas y lo que hay en «Lo logré» no se envían a la IA. La conversación se guarda solo en tu teléfono: puedes borrarla cuando quieras y se borra al cerrar sesión.",
      },
      {
        title: "Cómo borrarlos",
        text: "En la app, entra en Ajustes y toca «Borrar mi cuenta». La cuenta, las metas, los planes, las notas, las revisiones, las cartas y «Lo logré» se borran al momento, y las fotos en la limpieza diaria. También puedes borrar una nota, una carta o un logro cuando quieras. Lo borrado puede seguir en las copias de seguridad hasta que se eliminan, en unos 7 días.",
      },
      { title: "Contacto", text: "Si tienes preguntas sobre tus datos, puedes escribirme." },
    ],
  },
  en: {
    title: "Mis metas privacy policy",
    description: "What data the Mis metas app stores, what it is used for and how to delete it.",
    updated: "Last updated: January 1, 2027",
    back: "Mis metas",
    contact: "Write to me through the contact form",
    sections: [
      {
        title: "What we store",
        text: "Your email, your irreversibly hashed password (if you use one), your time zone, your goals, your daily records, your plans (big goals, tasks, special dates, which may name other people, and what you choose for tomorrow), the notes and mood of each day, the reason if you tell why you can't do a goal one day, the hour when you complete a goal (without minutes), your answers in the monthly review, the letters you write to yourself and when they open, what you add to “Lo logré” (My wins) and the photos you add. Notes, moods, reasons, answers, letters and wins are optional. A closed letter isn't shown in the app until its date. They travel encrypted, but whoever runs the server can read the texts stored in the database. The server also keeps technical logs, such as the IP address, to protect the service.",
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
        text: "It is optional and uses Groq, an AI provider in the United States. Only when you ask for ideas or tap “Mejorar con IA” (Improve with AI), we send what you wrote for that request: what you want to achieve or the goal's text, why, and the time of day. We never send your email or photos. Groq doesn't keep these texts by default, although it may store them for up to 30 days to fix failures or investigate abuse. Don't write personal data there.",
      },
      {
        title: "If you chat with Sol",
        text: "Sol, “Mi semana” (My week) and “Ordenar mi día” (Plan my day) also use Groq, and only after you accept it in the app. We send the text, the days, the time of day and the last 7 days' completion of your active goals. When you chat, also your message and up to 10 previous messages. To plan your day, only the goals you have left today, with that data and their duration, whether they are important and whether they have a minimal version, plus the minutes you have. We don't send your reason here. Your big goals, tasks, special dates, notes, moods, reasons, hours, reviews, letters and wins are not sent to the AI. The conversation is stored only on your phone: you can delete it at any time, and it is deleted when you sign out.",
      },
      {
        title: "How to delete it",
        text: "In the app, open Ajustes (Settings) and tap “Borrar mi cuenta” (Delete my account). The account, goals, plans, notes, reviews, letters and wins are deleted immediately, and photos in the daily cleanup. You can also delete a note, a letter or a win at any time. Deleted data may remain in backups until they are removed, within about 7 days.",
      },
      { title: "Contact", text: "If you have questions about your data, you can write to me." },
    ],
  },
});
