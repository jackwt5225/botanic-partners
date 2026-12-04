/**
 * WCAG 2.x relative luminance and contrast ratio.
 * https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio
 */

const HEX = /^#([0-9a-f]{6})$/i;

export function parseHex(hex: string): [number, number, number] {
  const match = HEX.exec(hex);
  if (!match) throw new Error(`Expected a 6-digit hex colour like #1A2B3C, got "${hex}"`);
  const n = parseInt(match[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function channel(value: number): number {
  const v = value / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** WCAG 2.2 AA minimums. */
export const AA = {
  /** 1.4.3 body text */
  text: 4.5,
  /** 1.4.3 large text: 24px regular or 18.66px bold and up */
  largeText: 3,
  /** 1.4.11 interface component boundaries, focus indicators, meaningful graphics */
  nonText: 3,
} as const;

export type ContrastUse = keyof typeof AA;

export function meetsAA(foreground: string, background: string, use: ContrastUse): boolean {
  return contrastRatio(foreground, background) >= AA[use];
}

/** Ratio rounded down to two decimals, so a displayed 4.50 never hides a 4.499. */
export function formatRatio(ratio: number): string {
  return (Math.floor(ratio * 100) / 100).toFixed(2);
}
