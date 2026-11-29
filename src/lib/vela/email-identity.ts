/**
 * One inbox, one address: the canonical form of an e-mail address, used to
 * spot the same person behind spelling variants. Lower-case, "+tag" dropped
 * (name+x@mail.com = name@mail.com), and for Gmail the dots in the local part
 * dropped and googlemail.com read as gmail.com (Gmail delivers m.i.a@gmail.com
 * and mia@googlemail.com to the same inbox as mia@gmail.com). Without this a
 * banned person could register again with a variant of the address they
 * already own, and even a confirmation mail would arrive.
 *
 * Shared by the sign-up check (auth-guard.server.ts) and the remembered
 * suspensions (age-review.server.ts). No server imports, so tests run it alone.
 */

const GMAIL_DOMAINS = new Set(["gmail.com", "googlemail.com"]);

/** Canonical address, or "" when there is no usable local part or domain. */
export function canonicalEmail(email: string): string {
  const [rawLocal = "", domain = ""] = email.trim().toLowerCase().split("@");
  let local = rawLocal.split("+")[0] ?? "";
  if (GMAIL_DOMAINS.has(domain)) {
    local = local.replace(/\./g, "");
    if (!local) return "";
    return `${local}@gmail.com`;
  }
  if (!local || !domain) return "";
  return `${local}@${domain}`;
}

/**
 * The address as the suspension memory normalized it before Gmail dots were
 * handled (lower-case, "+tag" dropped). Still checked so entries stored
 * before this change keep matching.
 */
export function legacyNormalizedEmail(email: string): string {
  const [local = "", domain = ""] = email.trim().toLowerCase().split("@");
  return `${local.split("+")[0]}@${domain}`;
}

/**
 * Identity strings of an e-mail login for the suspension memory. Stored
 * ("remember"): only the canonical form. Looked up ("carry"): the canonical
 * and the older form, so entries stored before this rule keep matching while
 * new ones never leave a second, stale entry behind.
 */
export function emailIdentities(email: string, purpose: "remember" | "carry"): string[] {
  const canonical = canonicalEmail(email);
  const legacy = legacyNormalizedEmail(email);
  if (!canonical) return [`email:${legacy}`];
  return purpose === "remember" ? [`email:${canonical}`] : [...new Set([`email:${canonical}`, `email:${legacy}`])];
}

/**
 * Same as canonicalEmail, as a Postgres expression over the column "email" of
 * the Better Auth "user" table (tested against the JS version in PGLite).
 */
export const CANONICAL_EMAIL_SQL = `(case
    when split_part(lower(trim(email)), '@', 2) in ('gmail.com', 'googlemail.com')
      then replace(split_part(split_part(lower(trim(email)), '@', 1), '+', 1), '.', '') || '@gmail.com'
    else split_part(split_part(lower(trim(email)), '@', 1), '+', 1) || '@' || split_part(lower(trim(email)), '@', 2)
  end)`;
