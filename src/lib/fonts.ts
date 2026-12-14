import { Inter, Instrument_Serif } from "next/font/google";

// Self-hosted at build time by next/font: no request to Google from the visitor's browser (GDPR).
export const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const fontDisplay = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});
