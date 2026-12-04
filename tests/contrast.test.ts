import { describe, expect, it } from "vitest";

import { AA, contrastRatio, formatRatio, meetsAA, parseHex } from "@/lib/color/contrast";
import { directions, pairings } from "@/lib/brand/directions";

describe("contrastRatio", () => {
  it("gives 21:1 for black on white, either way round", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 5);
    expect(contrastRatio("#FFFFFF", "#000000")).toBeCloseTo(21, 5);
  });

  it("gives 1:1 for identical colours", () => {
    expect(contrastRatio("#2F5D46", "#2F5D46")).toBeCloseTo(1, 5);
  });

  it("matches known reference values", () => {
    // #767676 is the lightest grey that passes AA on white; #777777 just fails.
    expect(contrastRatio("#767676", "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#777777", "#FFFFFF")).toBeLessThan(4.5);
    expect(meetsAA("#777777", "#FFFFFF", "text")).toBe(false);
    expect(meetsAA("#777777", "#FFFFFF", "largeText")).toBe(true);
  });

  it("rejects malformed colours", () => {
    expect(() => parseHex("#FFF")).toThrow();
    expect(() => parseHex("red")).toThrow();
    expect(() => parseHex("#GGGGGG")).toThrow();
  });

  it("rounds displayed ratios down, so a near miss never shows as a pass", () => {
    expect(formatRatio(4.4999)).toBe("4.49");
    expect(formatRatio(4.5)).toBe("4.50");
  });
});

describe("brand palettes", () => {
  for (const d of directions) {
    describe(`${d.name}`, () => {
      it("uses only valid 6-digit hex colours", () => {
        for (const [token, value] of Object.entries(d.palette)) {
          expect(() => parseHex(value), `${token} = ${value}`).not.toThrow();
        }
      });

      for (const p of pairings) {
        it(`${p.fg} on ${p.bg} meets AA for ${p.use} (${p.note})`, () => {
          const ratio = contrastRatio(d.palette[p.fg], d.palette[p.bg]);
          expect(ratio, `${d.palette[p.fg]} on ${d.palette[p.bg]} is ${formatRatio(ratio)}:1`).toBeGreaterThanOrEqual(
            AA[p.use],
          );
        });
      }
    });
  }

  it("declares a pairing for every text colour that has its own token", () => {
    const fgs = new Set(pairings.map((p) => p.fg));
    for (const token of [
      "ink",
      "muted",
      "onPrimary",
      "link",
      "accentText",
      "danger",
      "inverseInk",
      "inverseMuted",
      "onInverseAccent",
    ] as const) {
      expect(fgs.has(token), token).toBe(true);
    }
  });
});
