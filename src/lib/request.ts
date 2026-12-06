import "server-only";

import { createHash } from "node:crypto";

/** Best-effort client IP from Vercel / proxy headers. */
export function clientIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return headers.get("x-real-ip") ?? "unknown";
}

/** Store a salted hash, never the raw IP. */
export function hashIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT ?? process.env.ADMIN_SESSION_SECRET ?? "shasvada";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}
