// Recolorea el arte del logo (degradado cian → violeta del original) a la
// paleta de marca: el extremo cian pasa a azul polvo y el violeta a rojo
// amapola. Solo toca píxeles saturados: el texto crema/blanco y los brillos
// conservan su color, y el sombreado se mantiene escalando por el valor (V).
import sharp from "sharp";

export const POPPY = [230, 41, 31]; // Rojo amapola #E6291F
export const POWDER = [191, 221, 240]; // Azul polvo #BFDDF0
/** Azul polvo oscurecido para fondos claros (igual que --color-accent2 en claro). */
export const POWDER_ON_LIGHT = [40, 90, 120]; // #285A78

// Transición corta para que los colores no se mezclen (la mezcla de rojo y
// azul polvo da un rosa grisáceo): el cian de los reflejos queda azul polvo y
// el azul/violeta del cuerpo, rojo amapola.
const HUE_FROM = 200;
const HUE_TO = 214;

function hsv(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max ? d / max : 0, v: max / 255 };
}

/** Devuelve un PNG con el degradado de marca. `cool` es el color del extremo frío. */
export async function recolor(buffer, { cool = POWDER, warm = POPPY } = {}) {
  const { data, info } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;
    const { h, s, v } = hsv(data[i], data[i + 1], data[i + 2]);
    if (s < 0.25 || h < 150 || h > 320) continue; // crema, blancos y grises
    const t = Math.min(1, Math.max(0, (h - HUE_FROM) / (HUE_TO - HUE_FROM)));
    // Los brillos del original son el mismo tono con menos saturación.
    const w = Math.min(1, Math.max(0, (0.85 - s) / 0.6)) * 0.5;
    for (let c = 0; c < 3; c++) {
      const base = cool[c] + (warm[c] - cool[c]) * t;
      data[i + c] = Math.round((base * (1 - w) + 255 * w) * Math.min(1, v * 1.05));
    }
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toBuffer();
}
