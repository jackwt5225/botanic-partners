import {
  Archivo,
  Atkinson_Hyperlegible_Next,
  Instrument_Sans,
  Inter,
  Newsreader,
  Source_Sans_3,
} from "next/font/google";

/*
 * Fonts for the three brand directions. next/font downloads them at build
 * time and serves them from our own domain: no requests to Google from the
 * visitor's browser. All six are under the SIL Open Font License, which
 * allows use in logos.
 *
 * Only the first direction's fonts are preloaded; the others load as the
 * visitor scrolls, to keep this comparison page reasonably fast.
 */

export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
  preload: false,
});

export const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
  preload: false,
});

export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
  preload: false,
});

export const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  display: "swap",
  preload: false,
  // next/font has no metrics for this family yet, so it cannot build a
  // size-matched fallback. If Basalt is chosen, switch to next/font/local
  // with measured fallback metrics to avoid layout shift.
  adjustFontFallback: false,
  fallback: ["Verdana", "system-ui", "sans-serif"],
});

export const brandFontVariables = [instrumentSans, inter, newsreader, sourceSans, archivo, atkinson]
  .map((f) => f.variable)
  .join(" ");
