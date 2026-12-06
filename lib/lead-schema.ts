import { z } from "zod";
import { POSTCODE_RE } from "./postcode";

/**
 * Single source of truth for the lead form. Used by the client (per-step validation)
 * and by POST /api/leads. Issue messages are error codes that the UI translates.
 */
export const PROPERTY_TYPES = ["apartment", "house", "building", "mixed"] as const;
export const RENTAL_STATUSES = ["full", "partial", "vacant"] as const;
export const SECTORS = ["social", "mid", "private", "unknown"] as const;
export const TIMELINES = ["asap", "6m", "exploring"] as const;
export const ROLES = ["owner", "heir", "adviser"] as const;
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export type ErrorCode = "required" | "postcode" | "email" | "phone" | "number" | "tooLong";

const blankToUndefined = (v: unknown) => (v == null || (typeof v === "string" && v.trim() === "") ? undefined : v);
const PHONE_RE = /^\+?[0-9\s().-]{8,20}$/;
const thisYear = new Date().getFullYear();

const reqText = (max = 120) =>
  z.preprocess(blankToUndefined, z.string({ error: "required" }).trim().max(max, { error: "tooLong" }));
const optText = (max = 120) =>
  z.preprocess(blankToUndefined, z.string().trim().max(max, { error: "tooLong" }).optional());
const optInt = (min: number, max: number) =>
  z.preprocess(
    (v) => {
      const b = blankToUndefined(v);
      return b === undefined ? undefined : Number(b);
    },
    z.number({ error: "number" }).int({ error: "number" }).min(min, { error: "number" }).max(max, { error: "number" }).optional(),
  );
const reqEnum = <T extends readonly [string, ...string[]]>(values: T) =>
  z.preprocess(blankToUndefined, z.enum(values, { error: "required" }));
const optEnum = <T extends readonly [string, ...string[]]>(values: T) =>
  z.preprocess(blankToUndefined, z.enum(values, { error: "required" }).optional());

export const leadSchema = z.object({
  // step 1: the property
  pc: z.preprocess(
    blankToUndefined,
    z
      .string({ error: "postcode" })
      .trim()
      .regex(POSTCODE_RE, { error: "postcode" })
      .transform((v) => v.replace(/\s/g, "").toUpperCase().replace(/^(\d{4})/, "$1 ")),
  ),
  nr: reqText(12),
  street: optText(),
  city: optText(),
  type: reqEnum(PROPERTY_TYPES),
  units: optInt(1, 10000),
  year: optInt(1600, thisYear + 1),
  // step 2: the tenancy
  status: reqEnum(RENTAL_STATUSES),
  sector: optEnum(SECTORS),
  rent: optInt(0, 10_000_000),
  when: optEnum(TIMELINES),
  // step 3: contact
  name: reqText(120),
  email: z.preprocess(blankToUndefined, z.email({ error: (iss) => (iss.input === undefined ? "required" : "email") }).max(200, { error: "tooLong" })),
  phone: z.preprocess(blankToUndefined, z.string({ error: "required" }).trim().regex(PHONE_RE, { error: "phone" })),
  role: z.preprocess((v) => blankToUndefined(v) ?? "owner", z.enum(ROLES, { error: "required" })),
  message: optText(2000),
  consent: z.preprocess((v) => v === true || v === "on" || v === "true", z.literal(true, { error: "required" })),
  // context
  locale: z.enum(["nl", "en"]).catch("nl"),
  utm_source: optText(200).catch(undefined),
  utm_medium: optText(200).catch(undefined),
  utm_campaign: optText(200).catch(undefined),
  utm_term: optText(200).catch(undefined),
  utm_content: optText(200).catch(undefined),
});

export type LeadInput = z.infer<typeof leadSchema>;
export type FieldName = Exclude<keyof LeadInput, "locale" | (typeof UTM_KEYS)[number]>;

export const STEP_FIELDS: readonly (readonly FieldName[])[] = [
  ["pc", "nr", "street", "city", "type", "units", "year"],
  ["status", "sector", "rent", "when"],
  ["name", "email", "phone", "role", "message", "consent"],
];

export const HONEYPOT_FIELD = "company_website";

export type FieldErrors = Partial<Record<FieldName, ErrorCode>>;

/** First error code per field, from a failed parse. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as FieldName | undefined;
    if (key && !(key in out)) out[key] = issue.message as ErrorCode;
  }
  return out;
}

/** Errors for one step only (other steps may still be empty). */
export function validateStep(data: Record<string, unknown>, step: number): FieldErrors {
  const result = leadSchema.safeParse(data);
  if (result.success) return {};
  const all = fieldErrors(result.error);
  const out: FieldErrors = {};
  for (const f of STEP_FIELDS[step]) if (all[f]) out[f] = all[f];
  return out;
}

export function stepOf(field: FieldName): number {
  return STEP_FIELDS.findIndex((fields) => fields.includes(field));
}
