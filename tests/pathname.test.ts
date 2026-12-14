import { describe, expect, it } from "vitest";
import { getPathname } from "@/i18n/pathname";
import { routing } from "@/i18n/routing";

describe("getPathname", () => {
  const defaultLocale = routing.defaultLocale;

  it("leaves default-locale paths unprefixed", () => {
    expect(getPathname({ href: "/", locale: defaultLocale })).toBe("/");
    expect(getPathname({ href: "/pricing", locale: defaultLocale })).toBe("/pricing");
  });

  it("keeps query strings and hashes", () => {
    expect(getPathname({ href: "/#faq", locale: defaultLocale })).toBe("/#faq");
    expect(getPathname({ href: "/pricing?plan=yearly", locale: defaultLocale })).toBe("/pricing?plan=yearly");
  });

  it("prefixes non-default locales", () => {
    // Cast: "fr" is not an active locale yet, but the prefix logic must already be right.
    const fr = "fr" as typeof defaultLocale;
    expect(getPathname({ href: "/", locale: fr })).toBe("/fr");
    expect(getPathname({ href: "/pricing", locale: fr })).toBe("/fr/pricing");
    expect(getPathname({ href: "/#faq", locale: fr })).toBe("/fr#faq");
  });
});
