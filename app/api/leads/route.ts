import { after, NextResponse } from "next/server";
import { getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { fieldErrors, HONEYPOT_FIELD, leadSchema } from "@/lib/lead-schema";
import { getLeadStore, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_MS } from "@/lib/lead-store";
import { clientIp, hashIp } from "@/lib/ip-hash";
import { emailConfigured, notifyNewLead } from "@/lib/notify";
import nl from "@/messages/nl.json";
import en from "@/messages/en.json";

type ErrorKind = "invalid" | "rejected" | "rate_limited" | "server";
const STATUS: Record<ErrorKind, number> = { invalid: 400, rejected: 422, rate_limited: 429, server: 500 };
const MESSAGE_KEY = { invalid: "invalid", rejected: "rejected", rate_limited: "rateLimited", server: "error" } as const;

async function readBody(req: Request): Promise<Record<string, unknown>> {
  const type = req.headers.get("content-type") ?? "";
  if (type.includes("application/json")) {
    const json = await req.json().catch(() => null);
    return json && typeof json === "object" ? (json as Record<string, unknown>) : {};
  }
  const form = await req.formData().catch(() => null);
  const out: Record<string, unknown> = {};
  form?.forEach((value, key) => {
    if (typeof value === "string") out[key] = value;
  });
  return out;
}

/** Minimal error page for browsers that posted the form without JavaScript. */
function htmlError(kind: ErrorKind, locale: Locale) {
  const m = (locale === "en" ? en : nl).form;
  const back = getPathname({ locale, href: "/verkopen" });
  const body = `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Huurbaken</title><meta name="robots" content="noindex"></head><body style="font:18px/1.6 system-ui,sans-serif;background:#EEF1EC;color:#13211F;padding:3rem 1.5rem;max-width:40rem;margin:auto"><main><p role="alert" style="font-weight:600">${m[MESSAGE_KEY[kind]]}</p><p><a href="${back}">${m.back}</a></p></main></body></html>`;
  return new NextResponse(body, { status: STATUS[kind], headers: { "content-type": "text/html; charset=utf-8" } });
}

export async function POST(req: Request) {
  const wantsJson = (req.headers.get("accept") ?? "").includes("application/json");
  const raw = await readBody(req);
  const locale: Locale = raw.locale === "en" ? "en" : "nl";

  const fail = (kind: ErrorKind, extra: Record<string, unknown> = {}) =>
    wantsJson ? NextResponse.json({ ok: false, error: kind, ...extra }, { status: STATUS[kind] }) : htmlError(kind, locale);

  // 1. Honeypot: real users never see or fill this field.
  const trap = raw[HONEYPOT_FIELD];
  if (typeof trap === "string" && trap.trim() !== "") return fail("rejected");

  // 2. Validation (same schema as the client).
  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) return fail("invalid", { errors: fieldErrors(parsed.error) });
  const lead = parsed.data;

  // 3. Rate limit on the salted IP hash, stored with each lead (works on serverless).
  const ipHash = hashIp(clientIp(req.headers));
  const store = getLeadStore();
  try {
    const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MS);
    if ((await store.recentCount(ipHash, since)) >= RATE_LIMIT_MAX) return fail("rate_limited");
  } catch (err) {
    // Database unreachable: don't block the lead, email can still deliver it.
    console.error("[leads] rate-limit check failed", err);
  }

  // 4. Deliver: save to the database and/or email. Success when at least one channel took it.
  let saved = false;
  try {
    await store.insert({
      locale: lead.locale,
      postcode: lead.pc,
      houseNumber: lead.nr,
      street: lead.street,
      city: lead.city,
      propertyType: lead.type,
      units: lead.units,
      yearBuilt: lead.year,
      rentalStatus: lead.status,
      sector: lead.sector,
      monthlyRent: lead.rent,
      timeline: lead.when,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      role: lead.role,
      message: lead.message,
      consent: lead.consent,
      ipHash,
      utmSource: lead.utm_source,
      utmMedium: lead.utm_medium,
      utmCampaign: lead.utm_campaign,
      utmTerm: lead.utm_term,
      utmContent: lead.utm_content,
    });
    saved = store.persistent;
  } catch (err) {
    console.error("[leads] save failed", err);
  }

  const testMode = process.env.LEADS_STORE === "memory" && !process.env.VERCEL;
  if (saved) {
    // Stored safely: send the email after the response so the user isn't kept waiting.
    after(() => notifyNewLead(lead));
  } else if (!testMode) {
    // Not stored: the email is the only copy, so wait for it and fail loudly if it didn't go.
    if (!emailConfigured()) console.error("[leads] no DATABASE_URL and no RESEND_API_KEY/LEAD_NOTIFY_EMAIL: lead not delivered");
    const sent = await notifyNewLead(lead);
    if (!sent) return fail("server");
  }

  const redirectTo = getPathname({ locale: lead.locale, href: "/bedankt" });
  if (wantsJson) return NextResponse.json({ ok: true, redirect: redirectTo }, { status: 201 });
  return NextResponse.redirect(new URL(redirectTo, req.url), 303);
}
