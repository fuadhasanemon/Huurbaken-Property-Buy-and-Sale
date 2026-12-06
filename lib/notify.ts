import type { LeadInput } from "./lead-schema";

/** Optional email notification via Resend. Skipped cleanly when not configured. */
export async function notifyNewLead(lead: LeadInput): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!key || !to) return;
  try {
    const { Resend } = await import("resend");
    const resend = new Resend(key);
    const lines = [
      `Postcode: ${lead.pc} ${lead.nr}${lead.street ? `, ${lead.street}` : ""}${lead.city ? `, ${lead.city}` : ""}`,
      `Type: ${lead.type}, units: ${lead.units ?? "-"}, built: ${lead.year ?? "-"}`,
      `Tenancy: ${lead.status}, sector: ${lead.sector ?? "-"}, rent: ${lead.rent ?? "-"}, when: ${lead.when ?? "-"}`,
      `Contact: ${lead.name} (${lead.role}), ${lead.email}, ${lead.phone}`,
      `Locale: ${lead.locale}`,
      lead.message ? `Message: ${lead.message}` : "",
    ].filter(Boolean);
    const { error } = await resend.emails.send({
      from: process.env.LEAD_NOTIFY_FROM ?? "Huurbaken <onboarding@resend.dev>",
      to,
      subject: `[Huurbaken test] New lead ${lead.pc}`,
      text: lines.join("\n"),
    });
    if (error) console.error("[leads] Resend error", error);
  } catch (err) {
    console.error("[leads] notification failed", err);
  }
}
