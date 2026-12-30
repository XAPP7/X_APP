import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ProjectMark } from "@/components/hq/project-mark";
import { PageTransition } from "@/components/hq/page-transition";
import { ProjectEmblem } from "@/components/hq/project-emblem";
import { ProjectProgress } from "@/components/hq/project-progress";
import { FOUNDERS, getNeighbours, getProject, projects, type CatalogueProject } from "@/lib/hq/projects";

// Fully prerendered; also makes unknown slugs answer with a real 404 status.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.name, description: project.description },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const { previous, next } = getNeighbours(project.slug);
  const facts = [
    ["Founder", FOUNDERS[project.founder].name],
    ["Category", project.category],
    ["Status", project.status],
    ["Release", project.release],
  ];

  return (
    <PageTransition>
      <main id="main" tabIndex={-1} className="outline-none">
        <ViewTransition name={`emblem-${project.slug}`} share="emblem" default="none">
          <div className="bg-void relative h-[38svh] min-h-64 lg:h-[52svh]">
            <ProjectEmblem slug={project.slug} live className="size-full" />
            <ProjectMark isPrivate={project.progress === null} />
          </div>
        </ViewTransition>

        <div className="gutter border-t border-white/12 pt-10 pb-20 lg:pt-14 lg:pb-28">
          <Link href="/#projects" className="link inline-flex min-h-11 items-center">
            All projects
          </Link>
          <p className="text-ash mt-6 font-mono">PROJECT {project.number}</p>
          <h1
            lang={project.lang}
            className="display mt-3 max-w-[16ch] text-[clamp(1.75rem,8vw,7.5rem)] leading-[1.02] hyphens-manual"
          >
            {project.name}
          </h1>
          <p className="mt-6 max-w-[34ch] text-xl text-[#c4c4c4] lg:text-2xl">{project.description}</p>
          {project.progress !== null && <ProjectProgress value={project.progress} />}
          <dl className="mt-12 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 border-b border-white/15 py-5 sm:block"
              >
                <dt className="text-ash">{label}</dt>
                <dd className="text-lg font-semibold sm:mt-1">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <nav aria-label="More projects" className="grid border-t border-white/12 sm:grid-cols-2">
          <NeighbourLink label="Previous" project={previous} />
          <NeighbourLink label="Next" project={next} />
        </nav>
      </main>
    </PageTransition>
  );
}

function NeighbourLink({ label, project }: { label: string; project: CatalogueProject }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="gutter hover:bg-red hover:text-void block border-white/12 py-10 transition-colors not-last:border-b focus-visible:-outline-offset-4 sm:not-last:border-r sm:not-last:border-b-0 sm:last:text-right lg:py-14"
    >
      <span className="block text-sm opacity-80">{label}</span>
      <span
        lang={project.lang}
        className="mt-2 block text-[clamp(1.375rem,2.6vw,2.5rem)] leading-[1.05] font-extrabold tracking-[-0.02em] [font-stretch:120%]"
      >
        {project.name}
      </span>
    </Link>
  );
}
