import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";
import { Reveal } from "./reveal";

/** Page section with a consistent vertical rhythm, labelled by its heading. */
export function Section({ id, className, children, ...props }: ComponentProps<"section"> & { id: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-20 sm:py-28", className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  lead,
  align = "center",
  className,
}: {
  /** Must match the parent Section id. */
  id: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-12 flex max-w-2xl flex-col gap-4 sm:mb-16",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={`${id}-title`} className="font-display text-title">
        {title}
      </h2>
      {lead && <p className="text-lead text-muted">{lead}</p>}
    </Reveal>
  );
}
