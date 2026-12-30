import Link from "next/link";
import { NAV_ITEMS } from "@/lib/hq/site";
import { ReplayIntro } from "./replay-intro";

const linkClass = "inline-flex min-h-11 items-center text-ash transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="gutter overflow-hidden border-t border-white/10 pt-14 pb-8 lg:pt-20">
      <p className="display text-[8.6vw] leading-[1.1] whitespace-nowrap">
        ADAM <span className="text-red">×</span> ARSÈNE
      </p>
      <div className="mt-6 flex flex-col gap-6 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-xl font-bold [font-stretch:118%]">BUILD THE FUTURE.</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.section}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <ReplayIntro className={linkClass} />
            </li>
          </ul>
        </nav>
      </div>
      <p className="text-ash mt-10 border-t border-white/10 pt-6 text-sm">© 2026 — ALL RIGHTS RESERVED.</p>
    </footer>
  );
}
