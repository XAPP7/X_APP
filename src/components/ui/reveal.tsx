import type { CSSProperties, ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type RevealProps<T extends ElementType> = {
  as?: T;
  /** Stagger step (0, 1, 2...) for items revealed together. */
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/**
 * Scroll reveal driven by CSS scroll timelines (see `.reveal` in globals.css):
 * no JavaScript, nothing hidden if unsupported, disabled under prefers-reduced-motion.
 * Apply the `reveal` class directly to glass elements instead of wrapping them:
 * an animated-opacity ancestor would stop their backdrop blur during the animation.
 */
export function Reveal<T extends ElementType = "div">({
  as,
  delay = 0,
  className,
  style,
  ...props
}: RevealProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component className={cn("reveal", className)} style={{ ...revealDelay(delay), ...style }} {...props} />
  );
}

export function revealDelay(step: number): CSSProperties {
  return { "--reveal-delay": step } as CSSProperties;
}
