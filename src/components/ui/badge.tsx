import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "live" | "soon" | "neutral";

const tones: Record<Tone, string> = {
  live: "text-live bg-live/10 ring-live/20",
  soon: "text-soon bg-soon/12 ring-soon/25",
  neutral: "text-muted bg-fg/5 ring-line",
};

export function Badge({
  tone = "neutral",
  dot = false,
  className,
  children,
}: {
  tone?: Tone;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
