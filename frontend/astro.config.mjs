// @ts-check
import node from "@astrojs/node";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

/**
 * SSR con el adaptador de Node: cada página sale del servidor con su contenido
 * ya renderizado (buscadores y lectores sin JavaScript lo ven entero) y los
 * componentes React se hidratan después como islas.
 *
 * `site` es el dominio canónico: de él salen canonical, og:url, robots.txt y
 * sitemap.xml. Se fija en build (SITE_URL) porque va dentro del bundle.
 */
export default defineConfig({
  site: process.env.SITE_URL ?? "https://edqs.online",
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [react()],
  server: {
    port: 5173,
  },
  vite: {
    plugins: [tailwindcss()],
    define: {
      // Build-arg heredado del Dockerfile (antes leído por Vite como VITE_*)
      "import.meta.env.VITE_APP_NAME": JSON.stringify(process.env.VITE_APP_NAME ?? "Portfolio"),
    },
    server: {
      // En desarrollo local el gateway/nginx no existen: proxy manual opcional.
      proxy: {
        "/api": { target: "http://localhost:80", changeOrigin: true },
        "/graphql": { target: "http://localhost:80", changeOrigin: true },
        "/media": { target: "http://localhost:80", changeOrigin: true },
      },
    },
  },
});
