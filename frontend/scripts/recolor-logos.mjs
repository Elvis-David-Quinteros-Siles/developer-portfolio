// Aplica la paleta de marca (brand-recolor.mjs) a los logos publicados.
// Lee siempre los originales cian/violeta de brand/logo-original-cian, así que
// se puede repetir sin degradar. Uso: node scripts/recolor-logos.mjs
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";
import { recolor, POWDER_ON_LIGHT } from "./brand-recolor.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ORIG = join(root, "brand", "logo-original-cian");
const PUB = join(root, "public");

const jobs = [
  ["logo-mark.png", {}],
  ["favicon.png", {}],
  ["apple-touch-icon.png", {}],
  ["logo-edqs.png", {}, "logo-edqs.webp"],
  ["logo-edqs-light.png", { cool: POWDER_ON_LIGHT }, "logo-edqs-light.webp"],
];

for (const [name, opts, webp] of jobs) {
  const out = await recolor(await sharp(join(ORIG, name)).toBuffer(), opts);
  await sharp(out).toFile(join(PUB, name));
  if (webp) {
    const { width, height } = await sharp(join(ORIG, webp)).metadata();
    await sharp(out).resize(width, height).webp({ quality: 90, alphaQuality: 100 }).toFile(join(PUB, webp));
  }
  console.log(`OK → public/${name}${webp ? ` + ${webp}` : ""}`);
}
