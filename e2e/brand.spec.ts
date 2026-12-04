import { expect, test } from "@playwright/test";

import { expectNoAxeViolations, watchConsole } from "./helpers";

test.describe("/brand", () => {
  test("shows all three directions with no console errors", async ({ page }) => {
    const problems = watchConsole(page);
    await page.goto("/brand");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("three brand directions");
    for (const name of ["Ledger", "Glasshouse", "Basalt"]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);
  });

  test("never scrolls sideways", async ({ page }) => {
    await page.goto("/brand");
    await page.waitForLoadState("networkidle");
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  test("is kept out of search engines", async ({ page }) => {
    await page.goto("/brand");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("has no automatically detectable accessibility problems", async ({ page }) => {
    await page.goto("/brand");
    await expectNoAxeViolations(page);
  });

  test("serves every font from our own domain", async ({ page, baseURL }) => {
    const external: string[] = [];
    page.on("request", (req) => {
      const url = new URL(req.url());
      if (url.origin !== new URL(baseURL!).origin) external.push(req.url());
    });
    await page.goto("/brand");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForLoadState("networkidle");
    expect(external).toEqual([]);
  });

  test("starts with a skip link and shows a visible focus ring", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium");
    await page.goto("/brand");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press("Tab");
    const outline = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const style = getComputedStyle(el);
      return { style: style.outlineStyle, width: parseFloat(style.outlineWidth) };
    });
    expect(outline.style).not.toBe("none");
    expect(outline.width).toBeGreaterThanOrEqual(2);
  });
});

test("holding page links to the brand directions", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Botanic Partners");
  await expectNoAxeViolations(page);
  await page.getByRole("link", { name: "Review the brand directions" }).click();
  await expect(page).toHaveURL(/\/brand$/);
});
