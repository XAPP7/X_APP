import { defineRouting } from "next-intl/routing";

/**
 * Locale routing.
 *
 * English is the only active locale for now. To switch French on:
 *   1. add "fr" to `locales` below,
 *   2. create messages/fr.json with the same keys as messages/en.json
 *      (the i18n test fails if keys drift apart).
 * With `localePrefix: "as-needed"`, English stays at "/" and French is served at "/fr/...".
 */
export const routing = defineRouting({
  locales: ["en"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
