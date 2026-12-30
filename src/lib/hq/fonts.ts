import { Archivo, JetBrains_Mono } from "next/font/google";

// Self-hosted at build time by next/font: no request to Google from the visitor's browser.
// Archivo's width axis gives one family both the expanded display cut and the text cut.
export const fontArchivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const fontCode = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
});

export const hqFontClasses = `${fontArchivo.variable} ${fontCode.variable}`;
