import { ViewTransition, type ReactNode } from "react";

/**
 * Wrap each page's content (not the layout: layouts persist, so enter/exit never fire there).
 * Navigations with <Link> are React transitions, so the browser's View Transitions API
 * cross-fades and lifts the new page in. The header is pinned via its own transition name.
 * Disabled under prefers-reduced-motion (globals.css).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
