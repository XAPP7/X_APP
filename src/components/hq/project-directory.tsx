"use client";

import clsx from "clsx";
import { useState } from "react";
import { FOUNDERS, getProjectsBy, projects, type FounderId } from "@/lib/hq/projects";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";

type Filter = "all" | FounderId;

const FILTERS: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All", count: projects.length },
  { id: "adam", label: FOUNDERS.adam.name, count: getProjectsBy("adam").length },
  { id: "arsene", label: FOUNDERS.arsene.name, count: getProjectsBy("arsene").length },
];

/** Column spans on the 12-column desktop grid, per view, so every view closes into full rows. */
const SPANS: Record<Filter, string[]> = {
  all: [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-4",
    "lg:col-span-4",
    "lg:col-span-4",
    "lg:col-span-5",
    "lg:col-span-7",
  ],
  adam: ["lg:col-span-4", "lg:col-span-4", "lg:col-span-4"],
  arsene: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"],
};

export function ProjectDirectory() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? projects : getProjectsBy(filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="gutter py-20 lg:py-32">
      <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="projects-title" className="display text-[clamp(2.5rem,7vw,6rem)]">
          Projects
        </h2>
        <div role="group" aria-label="Filter projects by founder" className="flex flex-wrap gap-2">
          {FILTERS.map(({ id, label, count }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={clsx(
                "min-h-11 border px-4 text-sm font-semibold tracking-[0.03em] uppercase transition-colors",
                filter === id
                  ? "border-red bg-red text-void"
                  : "hover:border-red hover:text-red border-[#4a4444] text-white",
              )}
            >
              {label}
              <span className="ml-2 font-mono font-normal">{count}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:mt-14 lg:grid-cols-12">
        {shown.map((project, index) => (
          <li
            // Keyed by view: changing the filter replays the entrance for the new selection.
            key={`${filter}-${project.slug}`}
            className={clsx(
              SPANS[filter][index],
              shown.length % 2 === 1 && index === shown.length - 1 && "md:max-lg:col-span-2",
            )}
          >
            <Reveal delay={(index % 3) * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
