import { boolean, index, integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const leads = pgTable(
  "leads",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    locale: text("locale").notNull(),
    postcode: text("postcode").notNull(),
    houseNumber: text("house_number").notNull(),
    street: text("street"),
    city: text("city"),
    propertyType: text("property_type").notNull(),
    units: integer("units"),
    yearBuilt: integer("year_built"),
    rentalStatus: text("rental_status").notNull(),
    sector: text("sector"),
    monthlyRent: integer("monthly_rent"),
    timeline: text("timeline"),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    role: text("role").notNull(),
    message: text("message"),
    consent: boolean("consent").notNull(),
    // SHA-256 of (IP_HASH_SALT + IP). The raw IP is never stored.
    ipHash: text("ip_hash").notNull(),
    utmSource: text("utm_source"),
    utmMedium: text("utm_medium"),
    utmCampaign: text("utm_campaign"),
    utmTerm: text("utm_term"),
    utmContent: text("utm_content"),
  },
  (t) => [index("leads_ip_hash_created_at_idx").on(t.ipHash, t.createdAt)],
);

export type NewLead = typeof leads.$inferInsert;
