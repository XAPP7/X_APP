/** Primary navigation. Phase 3 points "pricing" to the /pricing page. */
export const NAV_ITEMS = [
  { key: "apps", href: "/x-app#apps" },
  { key: "howItWorks", href: "/x-app#how-it-works" },
  { key: "pricing", href: "/x-app#pricing" },
  { key: "faq", href: "/x-app#faq" },
] as const;

export type NavKey = (typeof NAV_ITEMS)[number]["key"];
