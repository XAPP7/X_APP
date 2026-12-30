import Link from "next/link";
import { GlitchText } from "./glitch-text";

export function NotFoundScreen() {
  return (
    <main id="main" className="gutter flex min-h-[calc(100svh-4rem)] flex-col justify-center py-20">
      <p className="display text-red text-[clamp(6rem,26vw,20rem)]">
        <GlitchText text="404" delay={0.4} />
      </p>
      <h1 className="mt-6 text-3xl font-extrabold [font-stretch:118%]">This page doesn’t exist</h1>
      <p className="mt-3 max-w-[44ch] text-[#b0b0b0]">
        The address may be mistyped, or the page may have moved.
      </p>
      <div className="mt-8">
        <Link href="/" className="btn btn-solid">
          Back to home
        </Link>
      </div>
    </main>
  );
}
