import type { AppRecord } from "./types";

/**
 * Static copy of the `apps` seed, used until phase 2 reads the table from Supabase.
 * Names, taglines and slugs of the coming-soon apps are neutral working names, to be replaced.
 * Icons are generated placeholders (public/apps/<slug>/icon.svg).
 */
export const STATIC_APPS: AppRecord[] = [
  {
    slug: "improud",
    name: "Improud",
    tagline: "Guided meditation for calmer, kinder days.",
    description:
      "Short guided sessions, breathing exercises and gentle reminders to help you slow down and feel proud of the small steps.",
    icon_url: "/apps/improud/icon.svg",
    app_store_url: null, // TODO(owner): App Store URL
    web_url: null,
    status: "live",
    sort_order: 0,
  },
  {
    slug: "link-in-bio",
    name: "Link in Bio",
    tagline: "One simple page for all your links.",
    description: null,
    icon_url: "/apps/link-in-bio/icon.svg",
    app_store_url: null,
    web_url: null,
    status: "coming_soon",
    sort_order: 10,
  },
  {
    slug: "home-workouts",
    name: "Home Workouts",
    tagline: "Short, effective workouts. No equipment needed.",
    description: null,
    icon_url: "/apps/home-workouts/icon.svg",
    app_store_url: null,
    web_url: null,
    status: "coming_soon",
    sort_order: 20,
  },
  {
    slug: "weight-habits",
    name: "Weight Habits",
    tagline: "Lose weight with small, lasting daily habits.",
    description: null,
    icon_url: "/apps/weight-habits/icon.svg",
    app_store_url: null,
    web_url: null,
    status: "coming_soon",
    sort_order: 30,
  },
  {
    slug: "cycle-tracker",
    name: "Cycle Tracker",
    tagline: "Understand your cycle, privately.",
    description: null,
    icon_url: "/apps/cycle-tracker/icon.svg",
    app_store_url: null,
    web_url: null,
    status: "coming_soon",
    sort_order: 40,
  },
];
