import { expect, test } from "@playwright/test";
import { ROUTES } from "./helpers";

test.describe("language switch", () => {
  for (const route of ROUTES) {
    test(`keeps the equivalent route: ${route.nl} <-> ${route.en}`, async ({ page }) => {
      await page.goto(route.nl);
      await expect(page.locator("html")).toHaveAttribute("lang", "nl");
      await expect(page.locator('.lang a[data-lang="nl"]')).toHaveAttribute("aria-current", "true");

      await page.locator('.lang a[data-lang="en"]').click();
      await expect(page).toHaveURL(new RegExp(`${route.en}$`));
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(page.locator('.lang a[data-lang="en"]')).toHaveAttribute("aria-current", "true");

      await page.locator('.lang a[data-lang="nl"]').click();
      await expect(page).toHaveURL(new RegExp(`${route.nl}$`));
      await expect(page.locator("html")).toHaveAttribute("lang", "nl");
    });
  }

  test("switch links point at the localised slug without JavaScript too", async ({ page }) => {
    await page.goto("/nl/werkwijze");
    await expect(page.locator('.lang a[data-lang="en"]')).toHaveAttribute("href", "/en/how-it-works");
  });

  test("root redirects by Accept-Language, falling back to nl", async ({ request }) => {
    const en = await request.get("/", { headers: { "accept-language": "en-GB,en;q=0.9" }, maxRedirects: 0 });
    expect(en.status()).toBe(307);
    expect(en.headers()["location"]).toMatch(/\/en$/);
    const other = await request.get("/", { headers: { "accept-language": "fr-FR,fr;q=0.9" }, maxRedirects: 0 });
    expect(other.headers()["location"]).toMatch(/\/nl$/);
  });

  test("unknown pages show a localised 404", async ({ page }) => {
    const res = await page.goto("/en/does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveText("This page does not exist.");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    const nl = await page.goto("/nl/bestaat-niet");
    expect(nl?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveText("Deze pagina bestaat niet.");
  });

  test("mobile menu toggles aria-expanded", async ({ page }, info) => {
    test.skip(info.project.name === "desktop-1440", "menu button is only shown below 900px");
    await page.goto("/en");
    const btn = page.locator(".menu-btn");
    await expect(btn).toHaveAttribute("aria-expanded", "false");
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#nav")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(btn).toHaveAttribute("aria-expanded", "false");
  });
});
