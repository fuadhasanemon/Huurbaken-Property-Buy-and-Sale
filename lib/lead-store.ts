import { and, count, eq, gt } from "drizzle-orm";
import { getDb } from "./db";
import { leads, type NewLead } from "./db/schema";

export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

export interface LeadStore {
  recentCount(ipHash: string, since: Date): Promise<number>;
  insert(lead: NewLead): Promise<void>;
}

const postgresStore: LeadStore = {
  async recentCount(ipHash, since) {
    const [row] = await getDb()
      .select({ n: count() })
      .from(leads)
      .where(and(eq(leads.ipHash, ipHash), gt(leads.createdAt, since)));
    return row?.n ?? 0;
  },
  async insert(lead) {
    await getDb().insert(leads).values(lead);
  },
};

// Only for local e2e runs without a database (LEADS_STORE=memory). Never used on Vercel.
const memory: (NewLead & { createdAt: Date })[] = [];
const memoryStore: LeadStore = {
  async recentCount(ipHash, since) {
    return memory.filter((l) => l.ipHash === ipHash && l.createdAt > since).length;
  },
  async insert(lead) {
    memory.push({ ...lead, createdAt: new Date() });
  },
};

export function getLeadStore(): LeadStore {
  if (process.env.LEADS_STORE === "memory" && !process.env.VERCEL) return memoryStore;
  return postgresStore;
}
