"use client";

import clsx from "clsx";
import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/lib/hq/site";

type SectionId = (typeof NAV_ITEMS)[number]["section"];

/** Section crossing the middle of the screen on the home page. */
function useActiveSection(pathname: string): SectionId | null {
  const [inView, setInView] = useState<SectionId>("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setInView(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { section } of NAV_ITEMS) {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === "/") return inView;
  return pathname.startsWith("/projects/") ? "projects" : null;
}

export function Header() {
  const pathname = usePathname();
  const active = useActiveSection(pathname);
  const menuRef = useRef<HTMLDialogElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  const closeMenu = () => menuRef.current?.close();

  return (
    <header
      className="bg-void/75 sticky top-0 z-50 border-b border-white/8 backdrop-blur-md"
      style={{ viewTransitionName: "hq-header" }}
    >
      <div className="gutter flex h-16 items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-5">
          <Wordmark />
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em]">
            <span aria-hidden className="live-dot" />
            LIVE
          </p>
        </div>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-1">
            {NAV_ITEMS.map((item) => {
              const current = active === item.section;
              return (
                <li key={item.section}>
                  <Link
                    href={item.href}
                    aria-current={current ? "location" : undefined}
                    className={clsx(
                      "relative flex h-16 items-center px-4 text-sm font-semibold tracking-[0.04em] uppercase transition-colors hover:text-white",
                      current ? "text-white" : "text-ash",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={clsx(
                        "bg-red ease-out-expo absolute inset-x-4 -bottom-px h-0.5 origin-left transition-transform duration-500",
                        current ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => menuRef.current?.showModal()}
          className="-mr-2 flex h-11 items-center gap-2 px-2 text-sm font-semibold tracking-[0.04em] uppercase md:hidden"
        >
          Menu
          <span aria-hidden className="flex w-5 flex-col gap-1.5">
            <span className="h-0.5 bg-white" />
            <span className="bg-red ml-auto h-0.5 w-3" />
          </span>
        </button>
      </div>

      <m.div
        aria-hidden
        style={{ scaleX: progress }}
        className="bg-red absolute inset-x-0 -bottom-px h-px origin-left md:hidden"
      />

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="bg-void fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none text-white open:flex open:flex-col"
      >
        <div className="gutter flex h-16 shrink-0 items-center justify-between border-b border-white/8">
          <Wordmark onClick={closeMenu} />
          <button
            type="button"
            onClick={closeMenu}
            className="-mr-2 h-11 px-2 text-sm font-semibold tracking-[0.04em] uppercase"
          >
            Close
          </button>
        </div>
        <nav aria-label="Main" className="gutter flex grow flex-col justify-center">
          <ul>
            {NAV_ITEMS.map((item, index) => (
              <li
                key={item.section}
                className="rise border-b border-white/10"
                style={{ "--d": `${index * 60}ms` } as React.CSSProperties}
              >
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={active === item.section ? "location" : undefined}
                  className="display aria-[current]:text-red block py-5 text-[clamp(2rem,10.5vw,3.5rem)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="X/PROJECTS, home"
      className="flex h-11 items-center text-lg font-extrabold tracking-[-0.02em] [font-stretch:118%]"
    >
      X<span className="text-red">/</span>PROJECTS
    </Link>
  );
}
