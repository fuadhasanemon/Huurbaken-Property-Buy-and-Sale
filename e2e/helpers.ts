import { expect, type Page } from "@playwright/test";

export const ROUTES = [
  { nl: "/nl", en: "/en" },
  { nl: "/nl/verkopen", en: "/en/sell" },
  { nl: "/nl/bedankt", en: "/en/thank-you" },
  { nl: "/nl/werkwijze", en: "/en/how-it-works" },
  { nl: "/nl/over-ons", en: "/en/about" },
  { nl: "/nl/merk", en: "/en/brand" },
  { nl: "/nl/privacy", en: "/en/privacy" },
] as const;

/** Each test gets its own fake client IP so the rate limiter does not interfere between tests. */
export async function useFreshIp(page: Page) {
  const n = () => Math.floor(Math.random() * 250) + 1;
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.${n()}.${n()}.${n()}` });
}

/** Submitting real leads is skipped against a deployed site unless explicitly allowed. */
export const canSubmit = !process.env.PLAYWRIGHT_BASE_URL || process.env.E2E_ALLOW_SUBMIT === "1";

export async function fillStep1(page: Page, { pc = "1015 AB", nr = "12", type = "building" } = {}) {
  await page.locator("#f-pc").fill(pc);
  await page.locator("#f-nr").fill(nr);
  await page.locator("#f-type").selectOption(type);
}

export async function next(page: Page) {
  await page.locator(".step-panel:not([hidden]) [data-next]").click();
}

export async function expectStepHeadingFocused(page: Page, step: number) {
  await expect(page.locator(`#step-h-${step}`)).toBeFocused();
}
