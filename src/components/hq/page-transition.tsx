import { ViewTransition, type ReactNode } from "react";

/** Wraps a page's content: the new page wipes up over the old one. The header stays pinned. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="hq-page" exit="hq-page" default="none">
      {children}
    </ViewTransition>
  );
}
