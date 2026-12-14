import Image from "next/image";
import type { AppRecord } from "@/lib/apps/types";
import { cn } from "@/lib/cn";

/** App icon with the iOS-style rounded mask. Falls back to a monogram if no icon is set. */
export function AppIcon({
  app,
  size = 64,
  className,
  eager = false,
}: {
  app: Pick<AppRecord, "name" | "icon_url">;
  size?: number;
  className?: string;
  /** Load immediately (above the fold) instead of lazily. */
  eager?: boolean;
}) {
  const shape =
    "app-icon block shrink-0 overflow-hidden rounded-[22.5%] shadow-[0_1px_0_0_rgb(255_255_255/0.35)_inset,0_8px_20px_-10px_var(--glass-shadow)]";

  if (!app.icon_url) {
    return (
      <span
        aria-hidden
        style={{ width: size, height: size, fontSize: size * 0.42 }}
        className={cn(
          shape,
          "flex items-center justify-center bg-forest-600 font-display text-sand-50",
          className,
        )}
      >
        {app.name.charAt(0)}
      </span>
    );
  }

  return (
    <Image
      src={app.icon_url}
      alt=""
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      className={cn(shape, className)}
    />
  );
}
