import { createGlyphSheet, pixelRatio, randomGlyph } from "./glyphs";

const CELL = 16;
const FRAME_MS = 1000 / 24;
const POINTER_RADIUS = 130;

export type FieldShape = "x" | "none";

interface Cell {
  x: number;
  y: number;
  glyph: number;
  /** Resting brightness. */
  base: number;
  /** Position along Adam's (\) and Arsène's (/) stroke, 0–1, or -1 when the cell is outside it. */
  adam: number;
  arsene: number;
}

/**
 * A field of quiet glyphs in which the × between the two founders is written in light.
 * A pulse travels each stroke and they cross at the centre. Glyphs near the pointer wake up.
 */
export function createFieldScene(canvas: HTMLCanvasElement, shape: FieldShape, still: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { destroy() {} };

  const ratio = pixelRatio();
  const red = createGlyphSheet("#ff1e35", CELL, ratio);
  const white = createGlyphSheet("#ffffff", CELL, ratio);
  const pointer = { x: -9999, y: -9999 };

  let width = 0;
  let height = 0;
  let cells: Cell[] = [];
  let sparks: { x: number; y: number; speed: number; phase: number }[] = [];
  let frame = 0;
  let last = 0;
  let visible = true;

  function layout() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);

    const wide = width >= 900;
    const cx = wide ? width * 0.7 : width * 0.62;
    const cy = wide ? height * 0.37 : height * 0.3;
    const halfWidth = wide ? Math.min(width * 0.28, height * 0.56) : width * 0.56;
    const halfHeight = wide ? height * 0.42 : height * 0.28;
    const thickness = wide ? 58 : 34;
    const length = Math.hypot(halfWidth, halfHeight);

    cells = [];
    for (let y = 0; y < height; y += CELL) {
      for (let x = 0; x < width; x += CELL) {
        const dx = x + CELL / 2 - cx;
        const dy = y + CELL / 2 - cy;
        let base = Math.random() < 0.3 ? 0.05 + Math.random() * 0.07 : 0;
        let adam = -1;
        let arsene = -1;
        if (shape === "x" && Math.abs(dx) < halfWidth && Math.abs(dy) < halfHeight) {
          const toAdam = Math.abs(dx * halfHeight - dy * halfWidth) / length;
          const toArsene = Math.abs(dx * halfHeight + dy * halfWidth) / length;
          const near = Math.min(toAdam, toArsene);
          if (near < thickness) {
            const along = (dx / halfWidth + 1) / 2;
            if (toAdam < thickness) adam = along;
            if (toArsene < thickness) arsene = 1 - along;
            // Strokes thin out into the field towards their ends.
            const reach = 1 - Math.abs(dx) / halfWidth;
            if (Math.random() < 0.45 + reach) base = (0.35 + 0.4 * Math.random()) * (0.5 + 0.5 * reach);
          }
        }
        if (base > 0) cells.push({ x, y, glyph: randomGlyph(), base, adam, arsene });
      }
    }

    sparks = Array.from({ length: wide ? 34 : 14 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: 5 + Math.random() * 14,
      phase: Math.random() * 6.28,
    }));
  }

  function paint(now: number) {
    const time = now / 1000;
    // Pulse position runs past both ends so there is a rest between passes.
    const pulse = ((time * 0.28) % 1.7) - 0.3;

    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx!.clearRect(0, 0, width, height);

    for (const cell of cells) {
      if (Math.random() < 0.012) cell.glyph = randomGlyph();
      let light = cell.base;
      let hot = false;

      if (!still) {
        for (const along of [cell.adam, cell.arsene]) {
          if (along < 0) continue;
          const wave = 1 - Math.abs(along - pulse) / 0.14;
          if (wave > 0) light += wave * 0.6;
        }
        const distance = Math.hypot(cell.x - pointer.x, cell.y - pointer.y);
        if (distance < POINTER_RADIUS) light += (1 - distance / POINTER_RADIUS) * 0.75;
        hot = light > 0.98;
      }
      ctx!.globalAlpha = Math.min(light, 1);
      (hot ? white : red).draw(ctx!, cell.glyph, cell.x, cell.y, CELL);
    }

    ctx!.fillStyle = "#ff1e35";
    for (const spark of sparks) {
      const y = (((spark.y - time * spark.speed) % height) + height) % height;
      ctx!.globalAlpha = 0.35 + 0.35 * Math.sin(time * 1.4 + spark.phase);
      ctx!.fillRect(spark.x, y, 2, 2);
    }
    ctx!.globalAlpha = 1;
  }

  function loop(now: number) {
    frame = requestAnimationFrame(loop);
    if (now - last < FRAME_MS) return;
    last = now;
    paint(now);
  }

  function update() {
    cancelAnimationFrame(frame);
    if (still) paint(0);
    else if (visible && !document.hidden) frame = requestAnimationFrame(loop);
  }

  function onPointer(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
  }

  // Fires once on observe, so this also does the first layout.
  const sizeObserver = new ResizeObserver(() => {
    // Mobile browsers resize the viewport as their toolbar hides; only a real change needs a new field.
    if (canvas.clientWidth === width && Math.abs(canvas.clientHeight - height) < 100) return;
    layout();
    update();
  });
  sizeObserver.observe(canvas);

  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  viewObserver.observe(canvas);

  document.addEventListener("visibilitychange", update);
  window.addEventListener("pointermove", onPointer, { passive: true });

  return {
    destroy() {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pointermove", onPointer);
    },
  };
}
