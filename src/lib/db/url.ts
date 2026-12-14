/**
 * Makes a Postgres connection string safe for postgres.js and drizzle-kit.
 *
 * - Percent-encodes the user name and password, so a password copied raw from
 *   Supabase (with characters like % & @ / # ?) still works. Already-encoded
 *   values are left as they are.
 * - Drops `pgbouncer=true`, a Prisma-only flag. postgres.js would forward it to
 *   the server as a startup parameter, which Postgres rejects.
 */
export function normalizeDatabaseUrl(raw: string): string {
  const url = raw.trim();
  const schemeEnd = url.indexOf("://");
  if (schemeEnd === -1) return url;

  const scheme = url.slice(0, schemeEnd + 3);
  let rest = url.slice(schemeEnd + 3);

  // The host comes after the *last* @, since a raw password may itself contain @.
  const at = rest.lastIndexOf("@");
  if (at !== -1) {
    const userinfo = rest.slice(0, at);
    const colon = userinfo.indexOf(":");
    const user = colon === -1 ? userinfo : userinfo.slice(0, colon);
    const pass = colon === -1 ? null : userinfo.slice(colon + 1);
    const encoded = encodePart(user) + (pass === null ? "" : `:${encodePart(pass)}`);
    rest = `${encoded}@${rest.slice(at + 1)}`;
  }

  const q = rest.indexOf("?");
  if (q !== -1) {
    const params = new URLSearchParams(rest.slice(q + 1));
    params.delete("pgbouncer");
    const query = params.toString();
    rest = rest.slice(0, q) + (query ? `?${query}` : "");
  }

  return scheme + rest;
}

function encodePart(value: string): string {
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    // Not valid percent-encoding, so it is a raw value: encode it as is.
  }
  return encodeURIComponent(decoded);
}
