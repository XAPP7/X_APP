import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Locale negotiation and rewrites ("/" -> "/en" internally).
// Phase 2 adds Supabase session refresh here.
export default createMiddleware(routing);

export const config = {
  // Skip API and auth route handlers, tracked /go redirects, Next/Vercel internals and files with an extension.
  matcher: ["/((?!api/|auth/|go/|_next/|_vercel/|.*\\..*).*)"],
};
