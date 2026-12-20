// Genera las imágenes Open Graph (1200×630), una por idioma: public/og.png
// (es) y public/og-<lang>.png. Base.astro elige la del idioma de la página.
// Uso: npm run og  (requiere devDependency `sharp`). El dominio sale de
// SITE_URL, el mismo que usan canonical y sitemap (astro.config.mjs).
// Usa las fuentes del sitio (Inter, JetBrains Mono): tienen que estar
// instaladas en el sistema. Reproducible con Docker:
//   docker run --rm -v "$PWD":/app -w /app node:22-bookworm-slim sh -c \
//     "apt-get update -qq && apt-get install -qq -y fontconfig fonts-inter fonts-jetbrains-mono >/dev/null && node scripts/generate-og.mjs"
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const W = 1200;
const H = 630;
const SITE = new URL(process.env.SITE_URL ?? "https://edqs.online").host;

/** Titular por idioma (el mismo del perfil); el nombre y el stack no cambian. */
const HEADLINES = {
  es: "Ingeniero de Software · IA aplicada y Backend",
  en: "Software Engineer · Applied AI & Backend",
};
const STACK = ["Python", "Django", "React", "Go", "Docker", "RAG · LLMs"];

// Chips con ancho según el texto (fuente monoespaciada de 22 px)
const CHAR_W = 12.2;
const CHIP_PAD = 22;
const CHIP_GAP = 14;

function chips(labels, x0, y) {
  let x = x0;
  return labels
    .map((label) => {
      const w = Math.round(label.length * CHAR_W + CHIP_PAD * 2);
      const chip = `<rect x="${x}" y="${y}" width="${w}" height="42" rx="9" fill="rgba(236,235,255,0.04)" stroke="rgba(236,235,255,0.12)"/>
    <text x="${x + w / 2}" y="${y + 28}" text-anchor="middle">${escapeXml(label)}</text>`;
      x += w + CHIP_GAP;
      return chip;
    })
    .join("\n    ");
}

function escapeXml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const svg = (headline) => `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M 44 0 H 0 V 44" fill="none" stroke="rgba(236,235,255,0.05)" stroke-width="1"/>
    </pattern>
    <radialGradient id="glow" cx="50%" cy="0%" r="85%">
      <stop offset="0%" stop-color="#bfddf0" stop-opacity="0.16"/>
      <stop offset="55%" stop-color="#bfddf0" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#bfddf0" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#bfddf0"/>
      <stop offset="1" stop-color="#e6291f"/>
    </linearGradient>
    <radialGradient id="fade" cx="50%" cy="35%" r="80%">
      <stop offset="0%" stop-color="#080b0d" stop-opacity="0"/>
      <stop offset="100%" stop-color="#080b0d" stop-opacity="0.9"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="#080b0d"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#fade)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <!-- el isotipo se compone después con sharp: es un PNG, no cabe en el SVG -->

  <!-- nombre -->
  <text x="92" y="330" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="88" font-weight="700" fill="#eef5fa" letter-spacing="-2">Elvis Quinteros</text>

  <!-- headline -->
  <text x="92" y="402" font-family="'JetBrains Mono', Consolas, monospace" font-size="34" fill="#bfddf0">${escapeXml(headline)}</text>

  <!-- chips de stack -->
  <g font-family="'JetBrains Mono', Consolas, monospace" font-size="22" fill="#a9b6bf">
    ${chips(STACK, 92, 452)}
  </g>

  <!-- url -->
  <text x="92" y="566" font-family="'JetBrains Mono', Consolas, monospace" font-size="24" fill="#8b98a1">${SITE}</text>

  <!-- barra de acento inferior -->
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="url(#accent)"/>
</svg>`;

// El isotipo de marca va donde antes estaba la insignia "eq", al mismo tamaño.
const mark = await sharp(join(root, "public", "logo-mark.png"))
  .resize(76, 76)
  .toBuffer();

for (const [lang, headline] of Object.entries(HEADLINES)) {
  const out = join(root, "public", lang === "es" ? "og.png" : `og-${lang}.png`);
  await sharp(Buffer.from(svg(headline)), { density: 96 })
    .composite([{ input: mark, left: 90, top: 94 }])
    .png()
    .toFile(out);
  console.log("OK →", out);
}
