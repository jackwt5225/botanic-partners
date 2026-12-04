import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { wordmarks } from "@/components/brand/wordmark-data";
import { directions } from "@/lib/brand/directions";

describe("wordmarks", () => {
  for (const d of directions) {
    it(`${d.name} has a wordmark and a square mark with drawable paths`, () => {
      for (const key of [d.id, `${d.id}-mark`] as const) {
        const data = wordmarks[key as keyof typeof wordmarks];
        expect(data, key).toBeDefined();
        const [, , w, h] = data.viewBox;
        expect(w).toBeGreaterThan(0);
        expect(h).toBeGreaterThan(0);
        expect(data.layers.length).toBeGreaterThan(0);
        for (const [, path] of data.layers) expect(path).toMatch(/^M/);
      }
      expect(wordmarks[`${d.id}-mark` as keyof typeof wordmarks].viewBox.slice(2)).toEqual([48, 48]);
    });

    it(`${d.name} has downloadable SVG files with an accessible title`, () => {
      for (const file of ["wordmark", "wordmark-reversed", "mark", "mark-reversed"]) {
        const path = join(process.cwd(), "public", "brand", `${d.id}-${file}.svg`);
        expect(existsSync(path), path).toBe(true);
        const svg = readFileSync(path, "utf8");
        expect(svg).toContain("<title");
        expect(svg).toContain("Botanic Partners");
      }
    });
  }
});
