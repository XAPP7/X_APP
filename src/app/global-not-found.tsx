import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { fontDisplay, fontSans } from "@/lib/fonts";
import { site } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";

// Served for URLs outside any locale (no layout, no i18n context), so the copy is static English.
export const metadata: Metadata = {
  title: `Page not found · ${site.name}`,
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontSans.variable} ${fontDisplay.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <div aria-hidden className="ambient" />
        <main className="flex min-h-dvh items-center justify-center p-6">
          <div className="glass glass-strong flex max-w-lg flex-col items-center gap-5 rounded-glass p-10 text-center">
            <p className="font-display text-7xl text-accent-ink">404</p>
            <h1 className="font-display text-4xl">This page wandered off</h1>
            <p className="text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
            <Link href="/" className="rounded-full bg-accent px-5 py-2.5 font-medium text-accent-fg">
              Back to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
