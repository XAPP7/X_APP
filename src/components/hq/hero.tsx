import Link from "next/link";
import type { CSSProperties } from "react";
import { FOUNDERS } from "@/lib/hq/projects";
import { GlitchText } from "./glitch-text";
import { GlyphField } from "./glyph-field";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[calc(100svh-4rem-1px)] flex-col overflow-hidden">
      <GlyphField shape="x" className="absolute inset-0 size-full" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,#050505_6%,rgb(5_5_5/0.5)_40%,transparent_62%)]"
      />

      <div className="gutter relative flex grow flex-col justify-end pt-[34svh] pb-10 lg:pt-24 lg:pb-14">
        <h1 className="display text-[clamp(2.6rem,12.4vw,5.5rem)] lg:text-[clamp(4.5rem,7.5vw,8.75rem)]">
          <span className="rise block" style={delay(0)}>
            We don’t{" "}
            <span className="block">
              <GlitchText text="follow." delay={3} className="[font-kerning:none]" />
            </span>
          </span>
          <span className="rise block" style={delay(110)}>
            We <GlitchText text="build." delay={3.12} className="glow text-red" />
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="rise max-w-[34rem] text-lg text-[#b8b8b8] lg:text-xl" style={delay(240)}>
            Two minds. One vision. Multiple projects. Building the next generation of digital products.
          </p>
          <div className="rise flex flex-wrap gap-3" style={delay(340)}>
            <Link href="/#projects" className="btn btn-solid">
              See the projects
            </Link>
            <Link href="/#contact" className="btn btn-outline">
              Contact
            </Link>
          </div>
        </div>
      </div>

      <div className="rise bg-void/60 relative border-t border-white/12" style={delay(460)}>
        <p className="gutter grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-5 text-[clamp(1.25rem,5.4vw,2.5rem)] leading-tight font-extrabold [font-stretch:125%] lg:py-6">
          <Link href="/#founders" className="hover:text-red justify-self-start transition-colors">
            {FOUNDERS.adam.name}
          </Link>
          <span className="text-red">×</span>
          <Link href="/#founders" className="hover:text-red justify-self-end transition-colors">
            {FOUNDERS.arsene.name}
          </Link>
        </p>
      </div>
    </section>
  );
}
