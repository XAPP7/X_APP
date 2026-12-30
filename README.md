# ADAM × ARSÈNE headquarters + X_APP website

One Next.js app, two sites with separate root layouts and design systems:

| Site                                                    | Routes                  | Code                                                                    |
| ------------------------------------------------------- | ----------------------- | ----------------------------------------------------------------------- |
| **ADAM × ARSÈNE**, the public showcase of every project | `/`, `/projects/[slug]` | `src/app/(hq)`, `src/components/hq`, `src/lib/hq`                       |
| **X_APP**, product site, unfinished and `noindex`       | `/x-app`                | `src/app/[locale]`, the rest of `src/components`, `src/lib`, `messages` |

## ADAM × ARSÈNE: where to change things

- **Projects:** `src/lib/hq/projects.ts` (including `progress` in % and `release` date). A new project also needs an emblem in `src/components/hq/project-emblem.tsx` and a column span in `project-directory.tsx`.
- **Contact details:** `CONTACT_CHANNELS` in `src/lib/hq/site.ts`. Fill in `value` and `href`; the placeholder and the contact button become real links.
- **Colours, type, motion:** `src/app/(hq)/hq.css`.
- **Intro:** `src/components/hq/intro.tsx` (sequence and timings), `src/lib/hq/intro-scene.ts` (canvas), `src/lib/hq/intro-state.ts` (plays once per browser session, home page only).
- **Before going live:** set `NEXT_PUBLIC_SITE_URL` to the real domain (used by canonical URLs, sitemap and share image).

# X_APP website

Marketing site and account hub for the X_APP family of apps: lists every app and sells the single subscription that unlocks all of them with one account.

**Stack:** Next.js 16 (App Router, Server Components, Cache Components), React 19.3, TypeScript, Tailwind CSS 4, next-intl. Deployed on Vercel. Supabase (auth + data, shared with the iOS apps), Stripe and PostHog arrive in later phases; see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Getting started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000 (X_APP is at http://localhost:3000/x-app).

## Scripts

| Command          | What it does                                        |
| ---------------- | --------------------------------------------------- |
| `npm run dev`    | Dev server (Turbopack)                              |
| `npm run build`  | Production build                                    |
| `npm run start`  | Serve the production build                          |
| `npm run check`  | Typecheck + lint + format check + tests (run in CI) |
| `npm run test`   | Unit tests (Vitest)                                 |
| `npm run format` | Format with Prettier (sorts Tailwind classes)       |

Requires Node.js 22+.

## Project layout

```
messages/            UI copy per locale (en.json; fr.json when French is switched on)
public/apps/<slug>/  App icons (placeholders until the real icons are added)
src/app/[locale]/    Pages (root layout lives under the locale segment)
src/components/ui/   Design-system primitives (glass, buttons, badges, icons...)
src/components/layout/  Header, footer, theme, ambient background, page transitions
src/components/marketing/  Home-page sections
src/i18n/            Locale routing and localized links
src/lib/             Domain logic (apps, pricing, theme, site config)
src/proxy.ts         Request proxy (locale routing; Supabase session refresh in phase 2)
tests/               Unit tests
```

## Conventions

- **Server first.** Pages and sections are Server Components. Client Components receive already-translated strings and already-localized hrefs as props, so no i18n runtime ships to the browser.
- **Links:** use `Link` from `@/i18n/navigation` in Server Components; in Client Components use `next/link` with an href localized on the server (`getPathname`).
- **Icons:** add them to `src/components/ui/icons.tsx` (static SVG). Don't use `lucide-react` components: they render through a client boundary.
- **Glass + motion:** put the `reveal` class directly on glass elements rather than on a wrapper (an animated-opacity ancestor disables backdrop blur). Hover effects on revealed elements use `transform` (the `.lift` / `.press` classes), not Tailwind `translate-*`/`scale-*`.
- **Renaming the brand:** "X_APP" appears in `src/lib/site.ts` and `messages/*.json`.
