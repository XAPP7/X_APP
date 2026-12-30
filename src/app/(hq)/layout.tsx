import "./hq.css";
import type { Metadata, Viewport } from "next";
import { CursorGlow } from "@/components/hq/cursor-glow";
import { Footer } from "@/components/hq/footer";
import { Header } from "@/components/hq/header";
import { Intro } from "@/components/hq/intro";
import { MotionProvider } from "@/components/hq/motion-provider";
import { hqFontClasses } from "@/lib/hq/fonts";
import { introInitScript } from "@/lib/hq/intro-state";
import { hq } from "@/lib/hq/site";

export const metadata: Metadata = {
  metadataBase: new URL(hq.url),
  title: { default: hq.title, template: `%s — ${hq.name}` },
  description: hq.description,
  applicationName: hq.name,
  openGraph: { type: "website", siteName: hq.name, title: hq.title, description: hq.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

export default function HqLayout({ children }: LayoutProps<"/">) {
  return (
    // data-intro is set by the inline script before paint, hence suppressHydrationWarning.
    <html lang="en" data-scroll-behavior="smooth" className={hqFontClasses} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <MotionProvider>
          <Intro />
          <div id="site">
            <a
              href="#main"
              className="btn btn-solid fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0"
            >
              Skip to content
            </a>
            <Header />
            {children}
            <Footer />
          </div>
          <CursorGlow />
        </MotionProvider>
      </body>
    </html>
  );
}
