import type { LeadInput } from "./lead-schema";

/** True when Resend and a recipient are configured. */
export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_EMAIL);
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(lead: LeadInput): [string, string][] {
  const address = [`${lead.pc} ${lead.nr}`, lead.street, lead.city].filter(Boolean).join(", ");
  const list: [string, string | number | boolean | undefined][] = [
    ["Name", lead.name],
    ["Role", lead.role],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Address", address],
    ["Property type", lead.type],
    ["Units", lead.units],
    ["Year built", lead.year],
    ["Tenancy", lead.status],
    ["Sector", lead.sector],
    ["Monthly rent", lead.rent],
    ["Timeline", lead.when],
    ["Message", lead.message],
    ["Language", lead.locale],
    ["UTM", [lead.utm_source, lead.utm_medium, lead.utm_campaign, lead.utm_term, lead.utm_content].filter(Boolean).join(" / ")],
  ];
  return list.filter((r) => r[1] !== undefined && r[1] !== "").map(([k, v]) => [k, String(v)]);
}

/**
 * Emails the lead via Resend. Returns true when the email was accepted, false when it
 * was not configured or failed. Never throws.
 */
export async function notifyNewLead(lead: LeadInput): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!key || !to) return false;
  try {
    const { Resend } = await import("resend");
    const resend = new Resend(key);
    const data = rows(lead);
    const text = data.map(([k, v]) => `${k}: ${v}`).join("\n");
    const html = `<h2 style="font-family:sans-serif">New Huurbaken lead</h2><table cellpadding="6" style="font-family:sans-serif;border-collapse:collapse">${data
      .map(([k, v]) => `<tr><th align="left" style="border-bottom:1px solid #ddd">${esc(k)}</th><td style="border-bottom:1px solid #ddd">${esc(v)}</td></tr>`)
      .join("")}</table><p style="font-family:sans-serif;color:#666">Test site, all data fictional.</p>`;
    const { error } = await resend.emails.send({
      from: process.env.LEAD_NOTIFY_FROM || "Huurbaken <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()).filter(Boolean),
      replyTo: lead.email,
      subject: `[Huurbaken test] New lead: ${lead.name}, ${lead.pc} ${lead.nr}`,
      text,
      html,
    });
    if (error) {
      console.error("[leads] Resend error", error);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[leads] notification failed", err);
    return false;
  }
}
