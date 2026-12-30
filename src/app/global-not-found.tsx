import "./(hq)/hq.css";
import type { Metadata } from "next";
import { NotFoundScreen } from "@/components/hq/not-found-screen";
import { hqFontClasses } from "@/lib/hq/fonts";
import { hq } from "@/lib/hq/site";

// Served for URLs that match no route. It has no layout above it, so it brings its own document.
export const metadata: Metadata = { title: `Page not found — ${hq.name}` };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={hqFontClasses}>
      <body>
        <NotFoundScreen />
      </body>
    </html>
  );
}
