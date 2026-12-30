import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Locale negotiation and rewrites for the X_APP product site ("/x-app" -> "/en/x-app" internally).
// Phase 2 adds Supabase session refresh here.
export default createMiddleware(routing);

export const config = {
  // Only X_APP is localized (add a "/<locale>/:path*" entry per new locale). The Adam × Arsène site ("/", "/projects/...") is served directly, and
  // URLs that match nothing fall through to app/global-not-found.tsx.
  matcher: ["/x-app/:path*", "/en/:path*"],
};
