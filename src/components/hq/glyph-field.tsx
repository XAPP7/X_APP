"use client";

import { useEffect, useRef } from "react";
import { createFieldScene, type FieldShape } from "@/lib/hq/field-scene";

/** Animated glyph background. Runs only while on screen; a still frame under reduced motion. */
export function GlyphField({ shape, className }: { shape: FieldShape; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = createFieldScene(canvas, shape, still);
    return () => scene.destroy();
  }, [shape]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
