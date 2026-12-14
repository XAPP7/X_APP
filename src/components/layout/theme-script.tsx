import { themeInitScript } from "@/lib/theme";

/** Inline, render-blocking theme bootstrap. Must be rendered inside <head>. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />;
}
