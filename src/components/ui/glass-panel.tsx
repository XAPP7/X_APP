import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type Tint = "default" | "strong" | "subtle";

const tints: Record<Tint, string> = {
  default: "",
  strong: "glass-strong",
  subtle: "glass-subtle",
};

type GlassPanelProps<T extends ElementType> = {
  as?: T;
  /** Use "strong" behind long text, prices and forms to keep WCAG AA contrast. */
  tint?: Tint;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export function GlassPanel<T extends ElementType = "div">({
  as,
  tint = "default",
  className,
  ...props
}: GlassPanelProps<T>) {
  const Component: ElementType = as ?? "div";
  return <Component className={cn("glass rounded-glass", tints[tint], className)} {...props} />;
}
