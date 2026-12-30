import clsx from "clsx";
import type { CSSProperties } from "react";

/**
 * Text with a red signal fault. `once` tears the text into place a single time (reveals);
 * `idle` leaves it still, with a short burst every few seconds.
 */
export function GlitchText({
  text,
  mode = "idle",
  delay,
  className,
}: {
  text: string;
  mode?: "idle" | "once";
  /** Seconds before the first idle burst. */
  delay?: number;
  className?: string;
}) {
  return (
    <span
      data-text={text}
      className={clsx("glitch", mode === "once" ? "glitch-once" : "glitch-idle", className)}
      style={delay === undefined ? undefined : ({ "--glitch-delay": `${delay}s` } as CSSProperties)}
    >
      <span>{text}</span>
    </span>
  );
}
