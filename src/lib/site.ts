/**
 * Brand and company constants. "X_APP" is a working name: rename it here and in messages/*.json.
 */
export const site = {
  name: "X_APP",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // TODO(owner): real support address and company details (also used by the legal pages in phase 4).
  supportEmail: "support@example.com",
  company: {
    legalName: "X_APP S.à r.l.",
    country: "Luxembourg",
  },
} as const;
