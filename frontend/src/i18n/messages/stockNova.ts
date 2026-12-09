import { defineMessages } from "@/i18n/define";

/** Sección «Stocknova: inventario multi-almacén». */
export const stockNova = defineMessages({
  es: {
    ariaLabel: "Sistema de inventario Stocknova",
    eyebrow: "lab · full-stack",
    title: "Stocknova: inventario multi-almacén",
    description:
      "Sistema de gestión de inventario y ventas para negocios con varias sucursales. API REST en Laravel, panel en Vue y almacenamiento de objetos en MinIO, desplegado con Docker detrás de Nginx.",
    modulesLabel: "módulos",
    modules: {
      products: "Productos con precios por tipo de cliente, imágenes e importación desde Excel.",
      stock: "Stock por almacén y sucursal, con umbrales y estado de existencias.",
      sales: "Ventas, cotizaciones, pagos parciales, compras y devoluciones.",
      transfers: "Transferencias entre almacenes con control de salida y entrada.",
      units: "Conversión entre unidades de medida de un mismo producto.",
      kardex: "Kardex por producto y exportación de reportes a Excel y PDF.",
      dashboard: "Dashboard con KPIs de ventas, compras y pagos pendientes.",
      auth: "Autenticación JWT con roles y permisos granulares por módulo.",
    },
    flow: [
      "nginx (TLS) → contenedor frontend",
      "/        → SPA Vue 3 + Vuetify",
      "/api     → Laravel 11 (php-fpm) + worker de colas",
      "/storage → MinIO (imágenes, S3-compatible)",
      "Laravel  → PostgreSQL 16 (red dedicada)",
    ],
    demoAccount: "cuenta demo · solo lectura",
    user: "usuario",
    password: "clave",
    demoNote: "Puedes recorrer todos los módulos; las operaciones de escritura están bloqueadas en la API.",
    contact: "Contactar",
  },
  en: {
    ariaLabel: "Stocknova inventory system",
    eyebrow: "lab · full-stack",
    title: "Stocknova: multi-warehouse inventory",
    description:
      "Inventory and sales management for businesses with multiple branches. REST API in Laravel, Vue dashboard and MinIO object storage, deployed with Docker behind Nginx.",
    modulesLabel: "modules",
    modules: {
      products: "Products with per-customer-type pricing, images and Excel import.",
      stock: "Stock per warehouse and branch, with thresholds and availability status.",
      sales: "Sales, quotes, partial payments, purchases and returns.",
      transfers: "Transfers between warehouses with outbound and inbound control.",
      units: "Conversion between units of measure for the same product.",
      kardex: "Per-product stock ledger (kardex) and report export to Excel and PDF.",
      dashboard: "Dashboard with KPIs for sales, purchases and pending payments.",
      auth: "JWT authentication with roles and fine-grained per-module permissions.",
    },
    flow: [
      "nginx (TLS) → frontend container",
      "/        → Vue 3 + Vuetify SPA",
      "/api     → Laravel 11 (php-fpm) + queue worker",
      "/storage → MinIO (images, S3-compatible)",
      "Laravel  → PostgreSQL 16 (dedicated network)",
    ],
    demoAccount: "demo account · read-only",
    user: "user",
    password: "password",
    demoNote: "You can explore every module; write operations are blocked at the API.",
    contact: "Get in touch",
  },
});
