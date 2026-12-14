import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { routing } from "./routing";

/**
 * Per-request i18n config for Server Components.
 *
 * The locale comes from the `[locale]` root param (not from request headers), which keeps
 * pages statically prerenderable. Root params are not available in Server Actions or
 * Route Handlers: there, pass the locale explicitly, e.g. `getTranslations({ locale, namespace })`.
 */
export default getRequestConfig(async ({ locale: explicitLocale }) => {
  const candidate = explicitLocale ?? (await rootLocale());
  const locale = hasLocale(routing.locales, candidate) ? candidate : routing.defaultLocale;

  return {
    locale,
    // Fixed time zone so server and browser format dates identically (company is in Luxembourg).
    timeZone: "Europe/Luxembourg",
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
