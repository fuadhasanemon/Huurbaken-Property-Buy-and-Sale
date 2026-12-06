import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { ROUTES, next } from "./helpers";

const axe = (page: import("@playwright/test").Page) =>
  new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]);

test.describe("axe", () => {
  for (const route of ROUTES) {
    for (const path of [route.nl, route.en]) {
      test(`no violations on ${path}`, async ({ page }) => {
        await page.goto(path);
        const { violations } = await axe(page).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      });
    }
  }

  test("no violations with form errors and the mobile menu open", async ({ page }, info) => {
    await page.goto("/nl/verkopen");
    await next(page);
    await expect(page.locator("#f-pc-err")).toBeVisible();
    if (info.project.name !== "desktop-1440") await page.locator(".menu-btn").click();
    const { violations } = await axe(page).analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
  });

  test("no violations on the 404 page", async ({ page }) => {
    await page.goto("/en/missing-page");
    const { violations } = await axe(page).analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
  });
});
