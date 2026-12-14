/**
 * Mirrors `public.apps` in the shared Supabase database (also read by the iOS apps).
 * Phase 2 replaces this hand-written type with the generated Supabase types.
 */
export type AppStatus = "live" | "coming_soon";

export interface AppRecord {
  slug: string;
  name: string;
  tagline: string | null;
  description: string | null;
  icon_url: string | null;
  app_store_url: string | null;
  web_url: string | null;
  status: AppStatus;
  sort_order: number;
}
