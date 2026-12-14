import { routing, type Locale } from "./routing";

/** Localized href for the as-needed prefix strategy: "/pricing" -> "/pricing" (en) or "/fr/pricing". */
export function getPathname({ href, locale }: { href: string; locale: Locale }): string {
  const url = new URL(href, "http://localhost");
  const isDefault = locale === routing.defaultLocale;
  const pathname = isDefault ? url.pathname : `/${locale}${url.pathname === "/" ? "" : url.pathname}`;
  return `${pathname}${url.search}${url.hash}`;
}
