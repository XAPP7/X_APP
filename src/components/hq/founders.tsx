import clsx from "clsx";
import Link from "next/link";
import { FOUNDERS, getProjectsBy, type Founder } from "@/lib/hq/projects";
import { FounderFigure } from "./founder-figure";
import { Reveal } from "./reveal";

export function Founders() {
  return (
    <section id="founders" aria-labelledby="founders-title" className="gutter py-20 lg:py-32">
      <Reveal>
        <h2 id="founders-title" className="display text-[clamp(2.5rem,7vw,6rem)]">
          Founders
        </h2>
      </Reveal>
      <Reveal className="mt-10 grid gap-px md:grid-cols-2 lg:mt-14">
        <FounderCard founder={FOUNDERS.adam} />
        <FounderCard founder={FOUNDERS.arsene} />
      </Reveal>
    </section>
  );
}

function FounderCard({ founder }: { founder: Founder }) {
  const first = founder.id === "adam";
  return (
    <article
      aria-labelledby={`founder-${founder.id}`}
      className="founder bg-plate hover:border-red flex flex-col border border-line transition-colors"
    >
      {/* On small screens the two halves meet at the seam between the cards. */}
      <div
        className={clsx(
          "bg-void h-44 overflow-hidden sm:h-64 md:order-none md:h-[26rem] lg:h-[34rem]",
          first && "max-md:order-last",
        )}
      >
        <FounderFigure founder={founder.id} />
      </div>
      <div className="flex grow flex-col p-5 sm:p-8">
        <h3 id={`founder-${founder.id}`} className="display text-[clamp(2.25rem,5.4vw,5rem)] leading-none">
          {founder.name}
        </h3>
        <p className="mt-2 text-lg text-[#b0b0b0]">{founder.role}</p>
        <ul className="mt-6 border-t border-line">
          {getProjectsBy(founder.id).map((project) => (
            <li key={project.slug} className="border-b border-line">
              <Link
                href={`/projects/${project.slug}`}
                className="group hover:text-red flex min-h-12 items-center gap-4 py-2 font-semibold transition-colors"
              >
                <span className="text-ash font-mono text-sm font-normal">{project.number}</span>
                <span lang={project.lang}>{project.name}</span>
                <span
                  aria-hidden
                  className="text-red ml-auto transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
