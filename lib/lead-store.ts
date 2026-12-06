import { and, count, eq, gt } from "drizzle-orm";
import { getDb } from "./db";
import { leads, type NewLead } from "./db/schema";

export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

export interface LeadStore {
  /** False for the in-memory store: leads there are lost on restart. */
  persistent: boolean;
  recentCount(ipHash: string, since: Date): Promise<number>;
  insert(lead: NewLead): Promise<void>;
}

const postgresStore: LeadStore = {
  persistent: true,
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

// Used for local e2e runs (LEADS_STORE=memory) and whenever DATABASE_URL is missing,
// in which case it only backs the rate limit and email is the delivery channel.
const memory: (NewLead & { createdAt: Date })[] = [];
const memoryStore: LeadStore = {
  persistent: false,
  async recentCount(ipHash, since) {
    return memory.filter((l) => l.ipHash === ipHash && l.createdAt > since).length;
  },
  async insert(lead) {
    memory.push({ ...lead, createdAt: new Date() });
  },
};

export function getLeadStore(): LeadStore {
  if (process.env.LEADS_STORE === "memory" && !process.env.VERCEL) return memoryStore;
  if (!process.env.DATABASE_URL) return memoryStore;
  return postgresStore;
}
