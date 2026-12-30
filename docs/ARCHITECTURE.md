# Architecture (X_APP)

> X_APP is served under `/x-app`; `/` belongs to the ADAM × ARSÈNE site (see the README). The routes planned below
> predate that move: place them under `src/app/[locale]/x-app/`.

## Phases

| Phase | Scope                                                                                             | Status      |
| ----- | ------------------------------------------------------------------------------------------------- | ----------- |
| 1     | Next.js setup, design system (glass, colours, type, motion), home page with static app grid       | Done        |
| 2     | Supabase connection, migrations + seed, auth (Apple + magic link), dynamic app grid and app pages | Not started |
| 3     | Stripe Checkout, webhook → entitlements, /account with subscription status and Customer Portal    | Not started |
| 4     | Cancellation / withdrawal function, legal page drafts, cookie consent, pre-contract information   | Not started |
| 5     | /go redirects, PostHog, SEO (metadata, sitemap, OG images per app), performance + a11y pass       | Not started |

## Sitemap

English is served without a prefix. French will live under `/fr/...` once enabled (`src/i18n/routing.ts`).

| Route                                                         | Purpose                                                                                                                  | Phase |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----- |
| `/x-app`                                                      | Home: hero, app grid, how it works, pricing block, FAQ                                                                   | 1     |
| `/apps`                                                       | All apps (full grid)                                                                                                     | 2     |
| `/apps/[slug]`                                                | App page: screenshots, features, App Store button, "Included in X_APP"                                                   | 2     |
| `/pricing`                                                    | One plan, yearly by default / monthly option, renewal terms and pre-contract info before payment                         | 3     |
| `/login`, `/signup`                                           | Supabase Auth: Sign in with Apple + email magic link                                                                     | 2     |
| `/auth/callback`, `/auth/confirm`                             | Route handlers completing OAuth / magic-link sign-in                                                                     | 2     |
| `/account`                                                    | Profile, subscription, apps, cancel button, invoices (Portal), data export, delete account                               | 3     |
| `/cancel`                                                     | "Cancel subscription / withdraw from contract": one confirmation step (signed in) or online withdrawal form (signed out) | 4     |
| `/legal/terms`                                                | Terms of sale (CGV), draft                                                                                               | 4     |
| `/legal/privacy`                                              | Privacy policy (GDPR), draft                                                                                             | 4     |
| `/legal/notice`                                               | Legal notice (mentions légales, Luxembourg company), draft                                                               | 4     |
| `/legal/cookies`                                              | Cookie policy, draft                                                                                                     | 4     |
| `/legal/withdrawal`                                           | Right of withdrawal + model withdrawal form, draft                                                                       | 4     |
| `/go/[slug]`                                                  | Tracked redirect used by the apps, with UTM parameters                                                                   | 5     |
| `/api/stripe/webhook`                                         | Stripe webhook (signature-verified, idempotent)                                                                          | 3     |
| `/api/account/export`                                         | GDPR data export (JSON download)                                                                                         | 3     |
| `/sitemap.xml`, `/robots.txt`, `/apps/[slug]/opengraph-image` | SEO                                                                                                                      | 5     |

Checkout and Customer Portal sessions are created by Server Actions, not public API routes.

## Components

### Design-system primitives (`src/components/ui`)

| Component                               | Notes                                                                               |
| --------------------------------------- | ----------------------------------------------------------------------------------- |
| `GlassPanel`                            | Frosted surface; `tint="default" \| "strong" \| "subtle"` (strong behind long text) |
| `Button`, `ButtonLink`, `buttonClasses` | `primary`, `glass`, `ghost`; spring press                                           |
| `Badge`                                 | `live`, `soon`, `neutral` tones                                                     |
| `Container`, `Section`, `SectionHeader` | Layout rhythm and labelled sections                                                 |
| `SegmentedControl`                      | Radio-based, works without JS; sliding indicator in CSS                             |
| `Reveal`                                | CSS scroll-driven reveal (no JS)                                                    |
| `icons`                                 | Static inline SVG icons (Lucide paths)                                              |

### Layout (`src/components/layout`)

`SiteHeader` (floating glass bar, progressive blur veil), `MobileNav` (Popover API), `SiteFooter` (includes the
withdrawal link required on every page), `Logo`, `ThemeScript` + `ThemeToggle` + `ThemeSelect`, `AmbientBackground`,
`SkipLink`, `PageTransition` (React `<ViewTransition>`).

### Marketing (`src/components/marketing`)

`Hero`, `AppDock`, `AppGrid`, `AppCard`, `AppIcon`, `HowItWorks`, `PricingBlock`, `Faq`.
Phase 2 adds `Screenshots`, `FeatureList`, `IncludedInBundle`, `AppStoreButton`.

### Later phases

- Auth: `AuthCard`, `AppleButton`, `MagicLinkForm`
- Billing / account: `CheckoutForm`, `PreContractInfo`, `ImmediateAccessConsent`, `SubscriptionCard`, `AppAccessList`,
  `AppStoreNotice`, `ManageBillingButton`, `CancelFlow`, `WithdrawalForm`, `DataExport`, `DeleteAccount`
- Consent / analytics: `CookieBanner`, `ConsentProvider`, `PostHogProvider`

## Design system

- **Colours:** raw palettes `forest`, `sage`, `sand` (Tailwind utilities) and semantic tokens (`bg`, `fg`, `muted`,
  `accent`, `accent-ink`, `line`, `ring`, `live`, `soon`) defined once with `light-dark()`.
- **Themes:** `<html data-theme>` set before first paint by an inline script from `localStorage`; without a stored
  choice (or without JS) the OS preference applies.
- **Glass:** `.glass` (+ `.glass-strong`, `.glass-subtle`, `.glass-inset` for nested panels). Falls back to opaque tints
  under `prefers-reduced-transparency`, `prefers-contrast: more`, no `backdrop-filter` support, and forced colours.
- **Contrast:** every text token passes WCAG AA (≥ 4.5:1) against the worst-case backdrop (darkest/lightest blob mix)
  for each glass tint and with no glass at all, in both themes.
- **Type:** Inter (UI/body) + Instrument Serif (display), self-hosted via `next/font`. Fluid sizes `text-display`,
  `text-title`, `text-lead`.
- **Motion:** spring curves as CSS `linear()` (`--ease-spring`, `--ease-bounce`); hover/press springs (`.press`,
  `.lift`); page-load entrance (`.enter`); scroll reveal via CSS scroll timelines (`.reveal`); page transitions via
  React `<ViewTransition>` with the header pinned; ambient shapes animate `transform` only.
  Everything is disabled under `prefers-reduced-motion: reduce`.

## Rendering and performance

- Cache Components + Partial Prerendering: the home page is fully static (`○ /en`).
- Locale comes from the `[locale]` root param (`next/root-params`), not request headers, so pages stay static.
- Client JavaScript is limited to the framework and three small components (mobile nav, theme toggle, theme select).
  No i18n runtime and no icon library are shipped to the browser.
