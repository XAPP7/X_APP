import type { CSSProperties } from "react";
import { Link } from "@/i18n/navigation";
import type { AppRecord } from "@/lib/apps/types";
import { cn } from "@/lib/cn";
import { AppIcon } from "./app-icon";

/** Dock-style row of every app icon under the hero, with a springy hover. */
export function AppDock({ apps, label }: { apps: AppRecord[]; label: string }) {
  return (
    <nav aria-label={label} className="enter" style={{ "--enter-delay": 5 } as CSSProperties}>
      <ul role="list" className="glass inline-flex items-end gap-2 rounded-[1.75rem] p-2.5 sm:gap-3 sm:p-3">
        {apps.map((app) => (
          <li key={app.slug}>
            <Link
              href={`/apps/${app.slug}`}
              className="dock-item group relative block rounded-[22.5%] p-0.5 focus-visible:outline-offset-4"
            >
              <AppIcon
                app={app}
                size={56}
                eager
                className={cn("size-12 sm:size-14", app.status === "coming_soon" && "saturate-[0.65]")}
              />
              <span className="sr-only">{app.name}</span>
              <span
                aria-hidden
                className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 rounded-full bg-fg px-2.5 py-1 text-xs font-medium whitespace-nowrap text-bg opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block"
              >
                {app.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
