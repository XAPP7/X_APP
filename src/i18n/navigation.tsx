import NextLink from "next/link";
import { redirect as nextRedirect } from "next/navigation";
import { useLocale } from "next-intl";
import type { ComponentProps } from "react";
import { getPathname } from "./pathname";
import type { Locale } from "./routing";

export { getPathname };

/**
 * Localized navigation helpers.
 *
 * Deliberately not next-intl's `createNavigation`: its Link renders a client component that
 * needs NextIntlClientProvider, which ships the message-format runtime to every page.
 * Our routing is simple (prefix "as-needed", no localized pathnames), so a pure function
 * resolves hrefs on the server and the browser only receives plain links.
 * If localized pathnames (e.g. /fr/tarifs) are ever needed, switch back to createNavigation.
 */
/** Localized redirect for Server Components, Server Actions and Route Handlers. */
export function redirect({ href, locale }: { href: string; locale: Locale }): never {
  return nextRedirect(getPathname({ href, locale }));
}

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & {
  /** Unprefixed path, e.g. "/pricing" or "/#faq". */
  href: string;
  /** Target locale; defaults to the current one. */
  locale?: Locale;
};

/**
 * Server Component link with a localized href, rendered as a plain next/link.
 * In Client Components, receive hrefs already localized (via getPathname) and use next/link.
 */
export function Link({ href, locale, ...props }: LinkProps) {
  const currentLocale = useLocale();
  return <NextLink href={getPathname({ href, locale: locale ?? currentLocale })} {...props} />;
}
