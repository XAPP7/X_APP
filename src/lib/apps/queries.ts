import "server-only";
import { STATIC_APPS } from "./data";
import type { AppRecord } from "./types";

/**
 * Data access for the app catalogue. Phase 1 serves the static seed;
 * phase 2 swaps the body for a cached Supabase query (`'use cache'` + cacheTag("apps")).
 */
export async function getApps(): Promise<AppRecord[]> {
  return [...STATIC_APPS].sort((a, b) => a.sort_order - b.sort_order);
}
