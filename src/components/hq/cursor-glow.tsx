"use client";

import { useMotionValue, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useEffect } from "react";

const SPRING = { stiffness: 220, damping: 30, mass: 0.6 };

/** Red light that trails the pointer. Shown only for a real mouse; the native cursor stays. */
export function CursorGlow() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const smoothX = useSpring(x, SPRING);
  const smoothY = useSpring(y, SPRING);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <m.div
      aria-hidden
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed top-0 left-0 z-40 hidden motion-safe:pointer-fine:block"
    >
      <div className="size-120 -translate-1/2 bg-[radial-gradient(circle,rgb(255_30_53/0.11),transparent_65%)]" />
      <div className="absolute top-0 left-0 size-10 -translate-1/2 bg-[radial-gradient(circle,rgb(255_30_53/0.45),transparent_70%)]" />
    </m.div>
  );
}
