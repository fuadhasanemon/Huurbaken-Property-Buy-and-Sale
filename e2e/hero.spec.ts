import { expect, test } from "@playwright/test";

test.describe("hero", () => {
  test("a valid postcode lights the window, an invalid one does not", async ({ page }) => {
    await page.goto("/nl");
    const mine = page.locator(".skyline .mine");
    const glow = page.locator(".skyline .glow");
    await expect(mine).not.toHaveClass(/\blit\b/);

    await page.locator("#q-pc").fill("1015 AB");
    await expect(mine).toHaveClass(/\blit\b/);
    await expect(glow).toHaveClass(/\bon\b/);

    await page.locator("#q-pc").fill("0123 AB");
    await expect(mine).not.toHaveClass(/\blit\b/);
    await expect(glow).not.toHaveClass(/\bon\b/);

    await page.locator("#q-pc").fill("1015ab");
    await expect(mine).toHaveClass(/\blit\b/);
  });

  test("quick form validates the postcode", async ({ page }) => {
    await page.goto("/en");
    await page.locator("#q-pc").fill("12");
    await page.locator("#quick button[type=submit]").click();
    await expect(page.locator("#q-pc-err")).toHaveText("Enter a valid Dutch postcode, for example 1015 AB.");
    await expect(page.locator("#q-pc")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#q-pc")).toBeFocused();
    await expect(page).toHaveURL(/\/en$/);
  });

  test("quick form prefills the sell form", async ({ page }) => {
    await page.goto("/en");
    await page.locator("#q-pc").fill("1015 AB");
    await page.locator("#q-nr").fill("12");
    await page.locator("#q-type").selectOption("house");
    await page.locator("#quick button[type=submit]").click();
    await expect(page).toHaveURL(/\/en\/sell\?pc=1015\+AB&nr=12&type=house$/);
    await expect(page.locator("#f-pc")).toHaveValue("1015 AB");
    await expect(page.locator("#f-nr")).toHaveValue("12");
    await expect(page.locator("#f-type")).toHaveValue("house");
  });
});
