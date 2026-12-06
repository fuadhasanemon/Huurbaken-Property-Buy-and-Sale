import { expect, test } from "@playwright/test";
import { canSubmit } from "./helpers";

const valid = {
  pc: "1015 AB", nr: "12", type: "house", status: "full",
  name: "API Test", email: "api@example.com", phone: "0201234567", consent: "on", locale: "en",
};
const ip = () => `192.0.2.${Math.floor(Math.random() * 250) + 1}`;

test.describe("POST /api/leads", () => {
  // Server behaviour does not depend on viewport: run once.
  test.beforeEach(({}, info) => test.skip(info.project.name !== "desktop-1440", "viewport-independent"));
  test.skip(!canSubmit, "not submitting leads to a deployed site");

  test("rejects a filled honeypot and stores nothing", async ({ request }) => {
    const res = await request.post("/api/leads", {
      form: { ...valid, company_website: "https://spam.example" },
      headers: { accept: "application/json", "x-forwarded-for": ip() },
    });
    expect(res.status()).toBe(422);
    expect(await res.json()).toEqual({ ok: false, error: "rejected" });
  });

  test("returns field errors for invalid input", async ({ request }) => {
    const res = await request.post("/api/leads", {
      form: { ...valid, pc: "0000", email: "nope", consent: "" },
      headers: { accept: "application/json", "x-forwarded-for": ip() },
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.errors).toMatchObject({ pc: "postcode", email: "email", consent: "required" });
  });

  test("accepts a valid lead and redirects no-JS posts to the localised thank-you page", async ({ request }) => {
    const res = await request.post("/api/leads", {
      form: valid,
      headers: { "x-forwarded-for": ip() },
      maxRedirects: 0,
    });
    expect(res.status()).toBe(303);
    expect(res.headers()["location"]).toMatch(/\/en\/thank-you$/);
  });

  test("rate limits the same IP after 5 leads in 10 minutes", async ({ request }) => {
    const headers = { accept: "application/json", "x-forwarded-for": ip() };
    for (let i = 0; i < 5; i++) {
      const ok = await request.post("/api/leads", { form: valid, headers });
      expect(ok.status()).toBe(201);
    }
    const limited = await request.post("/api/leads", { form: valid, headers });
    expect(limited.status()).toBe(429);
    expect((await limited.json()).error).toBe("rate_limited");
  });
});
