import { createGlyphSheet, pixelRatio, randomGlyph } from "./glyphs";

const CELL = 18;
const TRAIL = 16;
const WARP_MS = 900;

interface Particle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  phase: number;
  /** Seconds after start at which the particle lights up. */
  born: number;
}

interface Column {
  head: number;
  speed: number;
  glyphs: number[];
}

/** Canvas behind the intro: red particles, then falling glyphs, then everything rushes past the viewer. */
export function createIntroScene(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { rain() {}, warp() {}, destroy() {} };

  const ratio = pixelRatio();
  const red = createGlyphSheet("#ff1e35", CELL, ratio);
  const white = createGlyphSheet("#ffffff", CELL, ratio);

  let width = 0;
  let height = 0;
  let particles: Particle[] = [];
  let columns: Column[] = [];
  let rainStart = Infinity;
  let warpStart = Infinity;
  let frame = 0;
  let last = performance.now();
  const start = last;

  function newColumn(rows: number): Column {
    return {
      head: -Math.random() * rows * 1.2,
      speed: 9 + Math.random() * 16,
      glyphs: Array.from({ length: rows }, randomGlyph),
    };
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const rows = Math.ceil(height / CELL);
    columns = Array.from({ length: Math.ceil(width / CELL) }, () => newColumn(rows));
    particles = Array.from({ length: Math.min(130, Math.round((width * height) / 7000)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() < 0.15 ? 4 : 1 + Math.random() * 2,
      vx: (Math.random() - 0.5) * 10,
      vy: -6 - Math.random() * 22,
      phase: Math.random() * Math.PI * 2,
      born: Math.random() * 1.4,
    }));
  }

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    const time = (now - start) / 1000;

    const warp = Math.min(Math.max((now - warpStart) / WARP_MS, 0), 1);
    const push = warp ** 3 * 9;
    const cx = width / 2;
    const cy = height / 2;

    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx!.clearRect(0, 0, width, height);

    // Rain
    const rainFade = Math.min(Math.max((now - rainStart) / 900, 0), 1);
    if (rainFade > 0) {
      const size = CELL * (1 + push);
      columns.forEach((column, index) => {
        column.head += column.speed * delta * (1 + warp * 3);
        if (column.head - TRAIL > column.glyphs.length) columns[index] = newColumn(column.glyphs.length);
        const head = Math.floor(column.head);
        for (let step = 0; step < TRAIL; step++) {
          const row = head - step;
          if (row < 0 || row >= column.glyphs.length) continue;
          if (Math.random() < 0.012) column.glyphs[row] = randomGlyph();
          const x = cx + (index * CELL - cx) * (1 + push);
          const y = cy + (row * CELL - cy) * (1 + push);
          if (x < -size || x > width || y < -size || y > height) continue;
          ctx!.globalAlpha = rainFade * (1 - step / TRAIL) ** 1.6 * (step === 0 ? 0.95 : 0.7);
          (step === 0 ? white : red).draw(ctx!, column.glyphs[row], x, y, size);
        }
      });
    }

    // Particles
    ctx!.fillStyle = "#ff1e35";
    for (const particle of particles) {
      const age = time - particle.born;
      if (age < 0) continue;
      particle.x = (particle.x + particle.vx * delta + width) % width;
      particle.y = (particle.y + particle.vy * delta + height) % height;
      ctx!.globalAlpha = Math.min(age, 1) * (0.45 + 0.45 * Math.sin(time * 2 + particle.phase));
      const x = cx + (particle.x - cx) * (1 + push);
      const y = cy + (particle.y - cy) * (1 + push);
      const size = particle.size * (1 + push * 0.6);
      ctx!.fillRect(x, y, size, size);
    }
    ctx!.globalAlpha = 1;
  }

  resize();
  window.addEventListener("resize", resize);
  frame = requestAnimationFrame(draw);

  return {
    rain() {
      rainStart = performance.now();
    },
    warp() {
      warpStart = performance.now();
    },
    destroy() {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    },
  };
}

export type IntroScene = ReturnType<typeof createIntroScene>;
