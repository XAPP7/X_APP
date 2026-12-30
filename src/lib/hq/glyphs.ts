/** Pre-rendered glyph sheet: drawing text once and blitting it keeps thousands of glyphs cheap per frame. */

const CHARACTERS = "01XADMRSEN×/\\<>=+*#ΛΞΔΨΦアカサタナハマヤラワイキシチニヒミリ";

export const GLYPH_COUNT = CHARACTERS.length;

export interface GlyphSheet {
  draw(ctx: CanvasRenderingContext2D, index: number, x: number, y: number, size: number): void;
}

/** `cell` is the glyph box in CSS pixels; `resolution` is device pixels per CSS pixel in the sheet. */
export function createGlyphSheet(color: string, cell: number, resolution: number): GlyphSheet {
  const box = Math.ceil(cell * resolution);
  const sheet = document.createElement("canvas");
  sheet.width = box * GLYPH_COUNT;
  sheet.height = box;

  const ctx = sheet.getContext("2d");
  if (ctx) {
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-code") || "monospace";
    ctx.font = `500 ${box * 0.8}px ${family}, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    [...CHARACTERS].forEach((character, index) => {
      ctx.fillText(character, box * (index + 0.5), box * 0.54);
    });
  }

  return {
    draw(target, index, x, y, size) {
      target.drawImage(sheet, index * box, 0, box, box, x, y, size, size);
    },
  };
}

export const randomGlyph = () => Math.floor(Math.random() * GLYPH_COUNT);

/** Canvas pixel ratio, capped: above 2 the extra pixels cost far more than they show. */
export const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);
