#!/usr/bin/env node
/**
 * Mobile Lighthouse audit for one or more paths against a running server.
 *
 *   pnpm build && pnpm start          # in one terminal
 *   pnpm lighthouse / /brand          # in another
 *
 * Options (environment variables):
 *   LH_BASE_URL   default http://localhost:3000
 *   CHROME_PATH   Chrome or Chromium binary, if Lighthouse cannot find one
 *
 * Fails if any score is below the targets in BRIEF.md: Performance 90,
 * Accessibility, Best Practices and SEO 95. Pages marked noindex are expected
 * to lose SEO points, so SEO is reported but not enforced for them.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const base = process.env.LH_BASE_URL ?? "http://localhost:3000";
const paths = process.argv.slice(2).length ? process.argv.slice(2) : ["/"];
const targets = { performance: 90, accessibility: 95, "best-practices": 95, seo: 95 };
const outDir = join(process.cwd(), "lighthouse");
mkdirSync(outDir, { recursive: true });

let failed = false;
for (const path of paths) {
  const url = new URL(path, base).toString();
  const name = path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replace(/\//g, "_");
  const out = join(outDir, `${name}.json`);
  execFileSync(
    "lighthouse",
    [
      url,
      "--quiet",
      "--output=json",
      `--output-path=${out}`,
      "--only-categories=performance,accessibility,best-practices,seo",
      "--chrome-flags=--headless=new --no-sandbox",
    ],
    { stdio: "inherit" },
  );
  const report = JSON.parse(readFileSync(out, "utf8"));
  const noindex = report.audits["is-crawlable"]?.score === 0;
  const rows = Object.entries(targets).map(([key, min]) => {
    const score = Math.round((report.categories[key]?.score ?? 0) * 100);
    const enforced = !(key === "seo" && noindex);
    const ok = score >= min || !enforced;
    if (!ok) failed = true;
    return `${key.padEnd(15)} ${String(score).padStart(3)}  (target ${min})${ok ? "" : "  BELOW TARGET"}${enforced ? "" : "  noindex page, not enforced"}`;
  });
  const vitals = ["largest-contentful-paint", "cumulative-layout-shift", "total-blocking-time"]
    .map((id) => `${report.audits[id].title}: ${report.audits[id].displayValue}`)
    .join(" · ");
  console.log(`\n${url}\n  ${rows.join("\n  ")}\n  ${vitals}`);
}
process.exit(failed ? 1 : 0);
