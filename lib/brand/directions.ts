import type { ContrastUse } from "@/lib/color/contrast";

/**
 * The three brand directions shown on /brand. This file is the single source
 * of truth for their colours: the page renders from it and the contrast test
 * checks every pairing declared here. Once a direction is chosen, its palette
 * becomes the site's design tokens.
 */

export type Palette = {
  /** Page background */
  bg: string;
  /** Cards, form fields */
  surface: string;
  /** Alternate section background */
  surfaceAlt: string;
  /** Body and heading text */
  ink: string;
  /** Secondary text */
  muted: string;
  /** Primary button and brand colour */
  primary: string;
  /** Text on primary */
  onPrimary: string;
  /** Primary button hover */
  primaryHover: string;
  /** Inline links */
  link: string;
  /** Small coloured labels and figures */
  accentText: string;
  /** Decorative dividers (no contrast requirement) */
  border: string;
  /** Form field and checkbox edges */
  inputBorder: string;
  /** Focus indicator on light backgrounds */
  focus: string;
  /** Error text */
  danger: string;
  /** Dark sections: hero bands, footer */
  inverseBg: string;
  inverseInk: string;
  inverseMuted: string;
  /** Call to action on dark sections */
  inverseAccent: string;
  onInverseAccent: string;
  inverseFocus: string;
  /** Wordmark detail colour on light and dark backgrounds (logos are exempt from WCAG contrast) */
  wordmarkAccent: string;
  wordmarkAccentInverse: string;
};

export type Pairing = {
  fg: keyof Palette;
  bg: keyof Palette;
  use: ContrastUse;
  note: string;
};

export type FontRole = {
  family: string;
  /** CSS variable set by next/font */
  cssVar: string;
  why: string;
};

export type Direction = {
  id: "ledger" | "glasshouse" | "basalt";
  letter: "A" | "B" | "C";
  name: string;
  summary: string;
  feelsLike: string[];
  watchOut: string;
  heading: FontRole;
  body: FontRole;
  /** Corner radius for buttons, fields and cards */
  radius: string;
  palette: Palette;
};

/** Every text/background combination the site will use. Each must pass AA. */
export const pairings: Pairing[] = [
  { fg: "ink", bg: "bg", use: "text", note: "Body text on page" },
  { fg: "ink", bg: "surface", use: "text", note: "Body text on cards and fields" },
  { fg: "ink", bg: "surfaceAlt", use: "text", note: "Body text on alternate sections" },
  { fg: "muted", bg: "bg", use: "text", note: "Secondary text on page" },
  { fg: "muted", bg: "surface", use: "text", note: "Hints on cards and fields" },
  { fg: "muted", bg: "surfaceAlt", use: "text", note: "Secondary text on alternate sections" },
  { fg: "onPrimary", bg: "primary", use: "text", note: "Primary button label" },
  { fg: "onPrimary", bg: "primaryHover", use: "text", note: "Primary button label on hover" },
  { fg: "link", bg: "bg", use: "text", note: "Links on page" },
  { fg: "link", bg: "surface", use: "text", note: "Links on cards" },
  { fg: "accentText", bg: "bg", use: "text", note: "Labels and figures on page" },
  { fg: "accentText", bg: "surface", use: "text", note: "Labels and figures on cards" },
  { fg: "danger", bg: "surface", use: "text", note: "Error messages in forms" },
  { fg: "danger", bg: "bg", use: "text", note: "Error messages on page" },
  { fg: "inputBorder", bg: "surface", use: "nonText", note: "Field edges on cards" },
  { fg: "inputBorder", bg: "bg", use: "nonText", note: "Field edges on page" },
  { fg: "focus", bg: "bg", use: "nonText", note: "Focus ring on page" },
  { fg: "focus", bg: "surface", use: "nonText", note: "Focus ring on cards" },
  { fg: "primary", bg: "bg", use: "nonText", note: "Primary button edge and meter fill" },
  { fg: "primary", bg: "surfaceAlt", use: "nonText", note: "Meter fill on its track" },
  { fg: "inverseInk", bg: "inverseBg", use: "text", note: "Text on dark sections" },
  { fg: "inverseMuted", bg: "inverseBg", use: "text", note: "Secondary text on dark sections" },
  { fg: "onInverseAccent", bg: "inverseAccent", use: "text", note: "Button label on dark sections" },
  { fg: "inverseAccent", bg: "inverseBg", use: "nonText", note: "Button edge on dark sections" },
  { fg: "inverseFocus", bg: "inverseBg", use: "nonText", note: "Focus ring on dark sections" },
];

export const directions: Direction[] = [
  {
    id: "ledger",
    letter: "A",
    name: "Ledger",
    summary:
      "Clear, modern and data-led. Reads like a well-kept set of accounts: precise type, plenty of white space, one green used sparingly. The square dot on the i is a data point.",
    feelsLike: ["A good annual report", "Calm and exact", "Numbers first"],
    watchOut: "The most neutral of the three. Relies on photography and copy to feel local rather than generic.",
    heading: {
      family: "Instrument Sans",
      cssVar: "--font-instrument-sans",
      why: "A crisp grotesk with a little warmth in its curves. Holds up in long headlines.",
    },
    body: {
      family: "Inter",
      cssVar: "--font-inter",
      why: "Built for screens, very legible at small sizes, with tabular figures for valuation tables.",
    },
    radius: "0.375rem",
    palette: {
      bg: "#F6F6F3",
      surface: "#FFFFFF",
      surfaceAlt: "#ECEEE8",
      ink: "#111A26",
      muted: "#4D5866",
      primary: "#2F5D46",
      onPrimary: "#FFFFFF",
      primaryHover: "#244A37",
      link: "#2F5D46",
      accentText: "#8A6420",
      border: "#D8DBD3",
      inputBorder: "#7A8390",
      focus: "#111A26",
      danger: "#A12C2C",
      inverseBg: "#111A26",
      inverseInk: "#F6F6F3",
      inverseMuted: "#AEB7C2",
      inverseAccent: "#9CC7A4",
      onInverseAccent: "#111A26",
      inverseFocus: "#9CC7A4",
      wordmarkAccent: "#2F5D46",
      wordmarkAccentInverse: "#9CC7A4",
    },
  },
  {
    id: "glasshouse",
    letter: "B",
    name: "Glasshouse",
    summary:
      "Editorial and established. A confident serif, warm stone paper and deep green, like a respected local firm that has been around for decades. The arched mark nods to a Victorian glasshouse without spelling it out.",
    feelsLike: ["A trusted family solicitor", "Unhurried", "Respect for what was built"],
    watchOut:
      "Serif headlines can drift towards heritage or luxury if overused. Keep layouts plain and numbers prominent.",
    heading: {
      family: "Newsreader",
      cssVar: "--font-newsreader",
      why: "A newspaper serif designed for screens. Authoritative without being stiff.",
    },
    body: {
      family: "Source Sans 3",
      cssVar: "--font-source-sans",
      why: "A friendly, open sans with generous spacing. Comfortable for long reads.",
    },
    radius: "0.25rem",
    palette: {
      bg: "#F5F0E6",
      surface: "#FFFCF6",
      surfaceAlt: "#EAE2D3",
      ink: "#1E1C17",
      muted: "#5A5446",
      primary: "#1F4A3A",
      onPrimary: "#FFFCF6",
      primaryHover: "#173A2D",
      link: "#1F4A3A",
      accentText: "#8A5D27",
      border: "#DDD3C1",
      inputBorder: "#857B68",
      focus: "#1E1C17",
      danger: "#A03123",
      inverseBg: "#1F3A2F",
      inverseInk: "#F5F0E6",
      inverseMuted: "#C3CCBF",
      inverseAccent: "#E3C48F",
      onInverseAccent: "#1E1C17",
      inverseFocus: "#E3C48F",
      wordmarkAccent: "#1F4A3A",
      wordmarkAccentInverse: "#E3C48F",
    },
  },
  {
    id: "basalt",
    letter: "C",
    name: "Basalt",
    summary:
      "Sturdy, plain-spoken and unmistakably from here. Slate and granite greys, a gorse-yellow call to action, and a mark of three basalt columns stepping up, with lichen on top.",
    feelsLike: ["A well-run engineering firm", "Straight talking", "Built to last"],
    watchOut:
      "The darkest and boldest. Heavy dark sections need restraint so the site stays calm rather than corporate.",
    heading: {
      family: "Archivo",
      cssVar: "--font-archivo",
      why: "A sturdy grotesk, set semi-condensed. Strong headlines that fit on a phone.",
    },
    body: {
      family: "Atkinson Hyperlegible Next",
      cssVar: "--font-atkinson",
      why: "Designed by the Braille Institute for low-vision readers. Every letter is distinct, which suits an audience mostly over 55.",
    },
    radius: "0.125rem",
    palette: {
      bg: "#EFF0EE",
      surface: "#FFFFFF",
      surfaceAlt: "#E2E5E3",
      ink: "#1C2024",
      muted: "#50585F",
      primary: "#2A3238",
      onPrimary: "#FFFFFF",
      primaryHover: "#1C2024",
      link: "#3D5A41",
      accentText: "#3D5A41",
      border: "#D3D7D4",
      inputBorder: "#7C858C",
      focus: "#1C2024",
      danger: "#A3302A",
      inverseBg: "#1C2024",
      inverseInk: "#EFF0EE",
      inverseMuted: "#A9B1B7",
      inverseAccent: "#E8B03A",
      onInverseAccent: "#1C2024",
      inverseFocus: "#E8B03A",
      wordmarkAccent: "#4F7A52",
      wordmarkAccentInverse: "#93B894",
    },
  },
];

/** CSS custom properties for a direction, applied as an inline style on its section. */
export function directionStyle(d: Direction): Record<string, string> {
  const p = d.palette;
  return {
    "--bp-bg": p.bg,
    "--bp-surface": p.surface,
    "--bp-surface-alt": p.surfaceAlt,
    "--bp-ink": p.ink,
    "--bp-muted": p.muted,
    "--bp-primary": p.primary,
    "--bp-on-primary": p.onPrimary,
    "--bp-primary-hover": p.primaryHover,
    "--bp-link": p.link,
    "--bp-accent-text": p.accentText,
    "--bp-border": p.border,
    "--bp-input-border": p.inputBorder,
    "--bp-focus": p.focus,
    "--bp-danger": p.danger,
    "--bp-inverse-bg": p.inverseBg,
    "--bp-inverse-ink": p.inverseInk,
    "--bp-inverse-muted": p.inverseMuted,
    "--bp-inverse-accent": p.inverseAccent,
    "--bp-on-inverse-accent": p.onInverseAccent,
    "--bp-inverse-focus": p.inverseFocus,
    "--bp-wm-ink": p.ink,
    "--bp-wm-muted": p.muted,
    "--bp-wm-accent": p.wordmarkAccent,
    "--bp-wm-ink-inverse": p.inverseInk,
    "--bp-wm-muted-inverse": p.inverseMuted,
    "--bp-wm-accent-inverse": p.wordmarkAccentInverse,
    "--bp-radius": d.radius,
    "--bp-font-heading": `var(${d.heading.cssVar})`,
    "--bp-font-body": `var(${d.body.cssVar})`,
  };
}
