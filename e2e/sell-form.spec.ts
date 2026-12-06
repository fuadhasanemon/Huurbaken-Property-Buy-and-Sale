import { expect, test } from "@playwright/test";
import { canSubmit, expectStepHeadingFocused, fillStep1, next, useFreshIp } from "./helpers";

test.beforeEach(async ({ page }) => useFreshIp(page));

for (const locale of ["nl", "en"] as const) {
  const path = locale === "nl" ? "/nl/verkopen" : "/en/sell";
  const thanks = locale === "nl" ? "/nl/bedankt" : "/en/thank-you";

  test(`full 3-step submission reaches the thank-you page (${locale})`, async ({ page }) => {
    test.skip(!canSubmit, "not submitting leads to a deployed site");
    await page.goto(`${path}?utm_source=e2e&utm_campaign=test`);
    await expect(page.locator(".progress li").nth(0)).toHaveAttribute("aria-current", "step");

    await fillStep1(page);
    await page.locator("#f-city").fill("Amsterdam");
    await next(page);
    await expectStepHeadingFocused(page, 1);
    await expect(page.locator(".progress li").nth(0)).toHaveClass("done");
    await expect(page.locator(".progress li").nth(1)).toHaveAttribute("aria-current", "step");

    await page.locator('label.choice:has(input[value="full"])').click();
    await page.locator('label.choice:has(input[value="private"])').click();
    await page.locator("#f-rent").fill("1250");
    await next(page);
    await expectStepHeadingFocused(page, 2);

    await page.locator("#f-name").fill("Test Eigenaar");
    await page.locator("#f-email").fill("test@example.com");
    await page.locator("#f-phone").fill("+31 20 123 45 67");
    await page.locator("input[name=consent]").check();

    const response = page.waitForResponse((r) => r.url().endsWith("/api/leads"));
    await page.locator("button[type=submit]").click();
    expect((await response).status()).toBe(201);
    await expect(page).toHaveURL(new RegExp(`${thanks}$`));
    await expect(page.locator("h1")).toHaveText(locale === "nl" ? "Uw aanvraag is verstuurd." : "Your request has been sent.");
    await expect(page.locator(".skyline .mine")).toHaveClass(/\blit\b/);
  });
}

test("validation errors show inline, are linked and take focus", async ({ page }) => {
  await page.goto("/en/sell");
  await page.locator("#f-units").fill("");
  await next(page);
  const pc = page.locator("#f-pc");
  await expect(pc).toHaveAttribute("aria-invalid", "true");
  await expect(pc).toHaveAttribute("aria-describedby", "f-pc-err");
  await expect(page.locator("#f-pc-err")).toHaveText("Enter a valid Dutch postcode, for example 1015 AB.");
  await expect(page.locator("#f-nr-err")).toHaveText("This field is required.");
  await expect(page.locator("#f-type-err")).toHaveText("This field is required.");
  await expect(pc).toBeFocused();
  await expect(page.locator("#step-h-1")).toBeHidden();

  await fillStep1(page);
  await next(page);
  await expectStepHeadingFocused(page, 1);
  await next(page); // no rental status chosen
  await expect(page.locator("#f-status-err")).toHaveText("This field is required.");

  await page.locator('label.choice:has(input[value="vacant"])').click();
  await next(page);
  await page.locator("#f-email").fill("not-an-email");
  await page.locator("button[type=submit]").click();
  await expect(page.locator("#f-name-err")).toHaveText("This field is required.");
  await expect(page.locator("#f-email-err")).toHaveText("Enter a valid email address.");
  await expect(page.locator("#f-consent-err")).toHaveText("This field is required.");
  await expect(page).toHaveURL(/\/en\/sell$/);

  // Back keeps the entered values.
  await page.locator(".step-panel:not([hidden]) [data-back]").click();
  await expectStepHeadingFocused(page, 1);
  await expect(page.locator('input[value="vacant"]')).toBeChecked();
});

test("switching language keeps the form state and step", async ({ page }) => {
  await page.goto("/nl/verkopen");
  await fillStep1(page, { pc: "3511 AB", nr: "7", type: "apartment" });
  await next(page);
  await page.locator('label.choice:has(input[value="partial"])').click();

  await page.locator('.lang a[data-lang="en"]').click();
  await expect(page).toHaveURL(/\/en\/sell$/);
  await expect(page.locator("#step-h-1")).toBeVisible();
  await expect(page.locator("#step-h-1")).toContainText("How is the property let?");
  await expect(page.locator('input[value="partial"]')).toBeChecked();
  await page.locator(".step-panel:not([hidden]) [data-back]").click();
  await expect(page.locator("#f-pc")).toHaveValue("3511 AB");
  await expect(page.locator("#f-type")).toHaveValue("apartment");
});

test("a filled honeypot is rejected in the UI", async ({ page }) => {
  test.skip(!canSubmit, "not submitting leads to a deployed site");
  await page.goto("/en/sell");
  await fillStep1(page);
  await next(page);
  await page.locator('label.choice:has(input[value="full"])').click();
  await next(page);
  await page.locator("#f-name").fill("Bot");
  await page.locator("#f-email").fill("bot@example.com");
  await page.locator("#f-phone").fill("0201234567");
  await page.locator("input[name=consent]").check();
  await page.locator("#f-company-website").fill("https://spam.example", { force: true });
  await page.locator("button[type=submit]").click();
  await expect(page.locator(".form-alert")).toHaveText("This request could not be processed.");
  await expect(page).toHaveURL(/\/en\/sell$/);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("degrades to a single-page form that posts and redirects", async ({ page }) => {
    test.skip(!canSubmit, "not submitting leads to a deployed site");
    await useFreshIp(page);
    await page.goto("/nl/verkopen");
    await expect(page.locator("#step-h-2")).toBeVisible();
    await expect(page.locator("[data-next]").first()).toBeHidden();
    await fillStep1(page);
    await page.locator('label.choice:has(input[value="full"])').click();
    await page.locator("#f-name").fill("Zonder JS");
    await page.locator("#f-email").fill("nojs@example.com");
    await page.locator("#f-phone").fill("0201234567");
    await page.locator("input[name=consent]").check();
    await page.locator("button[type=submit]").click();
    await expect(page).toHaveURL(/\/nl\/bedankt$/);
  });
});
