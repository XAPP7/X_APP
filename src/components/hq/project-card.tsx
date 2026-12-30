"use client";

import clsx from "clsx";
import Link from "next/link";
import { ViewTransition, type PointerEvent } from "react";
import { FOUNDERS, type CatalogueProject } from "@/lib/hq/projects";
import { ProjectMark } from "./project-mark";
import { ProjectEmblem } from "./project-emblem";

/** Moves the card's light to the pointer without re-rendering. */
function followPointer(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - box.left}px`);
  card.style.setProperty("--my", `${event.clientY - box.top}px`);
}

export function ProjectCard({ project, className }: { project: CatalogueProject; className?: string }) {
  return (
    <article onPointerMove={followPointer} className={clsx("card cut flex h-full flex-col p-px", className)}>
      <ViewTransition name={`emblem-${project.slug}`} share="emblem" default="none">
        <div className="cut-clip bg-void relative h-52 grow sm:h-60">
          <ProjectEmblem slug={project.slug} className="size-full" />
          <ProjectMark isPrivate={project.progress === null} />
        </div>
      </ViewTransition>
      <div aria-hidden className="card-light pointer-events-none absolute inset-px" />

      <div className="relative flex flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 text-sm">
          <span className="text-ash font-mono">{project.number}</span>
          <span className="flex items-center gap-2 font-medium">
            <span aria-hidden className="live-dot" />
            {project.status}
          </span>
        </div>
        <h3
          lang={project.lang}
          className="mt-4 text-[clamp(1.5rem,2.1vw,2rem)] leading-[1.02] font-extrabold tracking-[-0.02em] [font-stretch:120%]"
        >
          {/* The link stretches over the whole card. */}
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.name}
          </Link>
        </h3>
        <p className="mt-3 max-w-[46ch] text-[#b0b0b0]">{project.description}</p>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-4 text-[0.9375rem]">
          <div className="flex gap-2">
            <dt className="text-ash">Founder</dt>
            <dd className="font-semibold">{FOUNDERS[project.founder].name}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-ash">Category</dt>
            <dd className="font-semibold">{project.category}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
