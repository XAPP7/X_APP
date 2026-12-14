"use client";

import { applyThemePreference } from "@/lib/theme";
import { cn } from "@/lib/cn";
import { MoonIcon, SunIcon } from "@/components/ui/icons";

/**
 * Header toggle between light and dark. Icons are swapped by CSS from <html data-theme>,
 * so the server markup never depends on the client's theme (no hydration mismatch).
 */
export function ThemeToggle({ label, className }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        const current = document.documentElement.dataset.theme;
        applyThemePreference(current === "dark" ? "light" : "dark");
      }}
      className={cn(
        "press inline-flex size-9 items-center justify-center rounded-full text-fg hover:bg-fg/[0.06]",
        className,
      )}
    >
      <SunIcon className="size-[1.15rem] dark:hidden" />
      <MoonIcon className="hidden size-[1.1rem] dark:block" />
    </button>
  );
}
