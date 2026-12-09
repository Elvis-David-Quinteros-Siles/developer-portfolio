import { defineMessages } from "@/i18n/define";

/** Sección «Blog full stack: Django REST + Next.js». */
export const blogPlatform = defineMessages({
  es: {
    ariaLabel: "Plataforma de blog full stack",
    eyebrow: "lab · full-stack",
    title: "Blog full stack: Django REST + Next.js",
    description:
      "Plataforma de publicación con autenticación completa, editor de posts, perfiles y analíticas. API en Django REST Framework, frontend en Next.js e imágenes en MinIO, desplegada con Docker detrás de Nginx.",
    featuresLabel: "funcionalidades",
    features: {
      auth: "Registro con activación por correo, login con JWT y segundo factor por OTP.",
      editor: "Editor enriquecido para crear y editar posts, con borradores y publicación.",
      categories: "Categorías, búsqueda y encabezados navegables dentro de cada post.",
      analytics: "Likes y analíticas de vistas e interacciones por post y por categoría.",
      profiles: "Perfiles públicos con foto, banner, biografía y redes sociales.",
      uploads: "Subida directa de imágenes a MinIO con URLs firmadas de corta duración.",
      newsletter: "Newsletter y formulario de contacto.",
      tasks: "Tareas programadas con Celery y Celery Beat sobre Redis.",
    },
    flow: [
      "nginx (TLS) → nginx del blog",
      "blog.edqs.online      → Next.js 15 (SSR + API routes)",
      "/drf-nextjs-blog/...  → MinIO (URLs firmadas)",
      "api.blog.edqs.online  → Django REST (Uvicorn)",
      "Celery worker + beat  → Redis",
      "Django                → PostgreSQL (red dedicada)",
    ],
    sharedInfra:
      "PostgreSQL y MinIO son compartidos con otros proyectos del servidor; el blog solo ve su base y su bucket, con un usuario propio en cada uno.",
    code: "Código",
  },
  en: {
    ariaLabel: "Full-stack blog platform",
    eyebrow: "lab · full-stack",
    title: "Full-stack blog: Django REST + Next.js",
    description:
      "Publishing platform with complete authentication, a post editor, profiles and analytics. Django REST Framework API, Next.js frontend and images on MinIO, deployed with Docker behind Nginx.",
    featuresLabel: "features",
    features: {
      auth: "Sign-up with email activation, JWT login and OTP two-factor authentication.",
      editor: "Rich text editor to create and edit posts, with drafts and publishing.",
      categories: "Categories, search and navigable headings within each post.",
      analytics: "Likes plus view and engagement analytics per post and per category.",
      profiles: "Public profiles with photo, banner, bio and social links.",
      uploads: "Direct image uploads to MinIO using short-lived signed URLs.",
      newsletter: "Newsletter and contact form.",
      tasks: "Scheduled jobs with Celery and Celery Beat on Redis.",
    },
    flow: [
      "nginx (TLS) → blog nginx",
      "blog.edqs.online      → Next.js 15 (SSR + API routes)",
      "/drf-nextjs-blog/...  → MinIO (signed URLs)",
      "api.blog.edqs.online  → Django REST (Uvicorn)",
      "Celery worker + beat  → Redis",
      "Django                → PostgreSQL (dedicated network)",
    ],
    sharedInfra:
      "PostgreSQL and MinIO are shared with other projects on the server; the blog only sees its own database and bucket, each with a dedicated user.",
    code: "Code",
  },
});
