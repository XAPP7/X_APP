"use client";

import Link from "next/link";
import { useRef } from "react";
import { buttonClasses } from "@/components/ui/button-styles";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

interface Item {
  href: string;
  label: string;
}

/**
 * Small-screen navigation using the native Popover API: top layer, Esc and
 * light-dismiss for free, focus returns to the trigger. JS only closes it after a link is used.
 * Hrefs arrive already localized from the server, so no i18n runtime ships to the browser.
 */
export function MobileNav({
  items,
  cta,
  labels,
}: {
  items: Item[];
  cta: Item;
  labels: { open: string; close: string; nav: string };
}) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const close = () => sheetRef.current?.hidePopover();

  return (
    <>
      <button
        type="button"
        popoverTarget="mobile-nav"
        aria-label={labels.open}
        className="press inline-flex size-10 items-center justify-center rounded-full hover:bg-fg/[0.06] md:hidden"
      >
        <MenuIcon className="size-5" />
      </button>

      <div
        id="mobile-nav"
        ref={sheetRef}
        popover="auto"
        className="nav-sheet glass glass-strong p-3 md:hidden"
      >
        <div className="flex justify-end">
          <button
            type="button"
            popoverTarget="mobile-nav"
            popoverTargetAction="hide"
            aria-label={labels.close}
            className="press inline-flex size-10 items-center justify-center rounded-full hover:bg-fg/[0.06]"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>
        <nav aria-label={labels.nav}>
          <ul className="flex flex-col px-2 pb-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex min-h-12 items-center rounded-2xl px-3 text-lg font-medium hover:bg-fg/[0.06]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={cta.href}
            onClick={close}
            className={buttonClasses({ size: "lg", className: "w-full" })}
          >
            {cta.label}
          </Link>
        </nav>
      </div>
    </>
  );
}
