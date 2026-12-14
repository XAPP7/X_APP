/** Primary navigation. Phase 3 points "pricing" to the /pricing page. */
export const NAV_ITEMS = [
  { key: "apps", href: "/#apps" },
  { key: "howItWorks", href: "/#how-it-works" },
  { key: "pricing", href: "/#pricing" },
  { key: "faq", href: "/#faq" },
] as const;

export type NavKey = (typeof NAV_ITEMS)[number]["key"];
