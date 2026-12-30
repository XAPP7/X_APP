import type { Metadata } from "next";
import { Contact } from "@/components/hq/contact";
import { Founders } from "@/components/hq/founders";
import { Hero } from "@/components/hq/hero";
import { LockIn } from "@/components/hq/lock-in";
import { PageTransition } from "@/components/hq/page-transition";
import { ProjectDirectory } from "@/components/hq/project-directory";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <PageTransition>
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ProjectDirectory />
        <LockIn />
        <Founders />
        <Contact />
      </main>
    </PageTransition>
  );
}
