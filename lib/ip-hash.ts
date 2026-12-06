import { createHash } from "node:crypto";

/** Client IP as reported by the platform proxy (Vercel sets x-forwarded-for / x-real-ip). */
export function clientIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return headers.get("x-real-ip")?.trim() || "unknown";
}

/** Salted SHA-256 so the raw IP is never stored. */
export function hashIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT;
  if (!salt && process.env.VERCEL_ENV === "production") {
    console.warn("[leads] IP_HASH_SALT is not set; using a fallback salt");
  }
  return createHash("sha256").update(`${salt ?? "huurbaken-dev-salt"}:${ip}`).digest("hex");
}
