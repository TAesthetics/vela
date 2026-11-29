import { createHash, randomBytes } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import type { Sql } from "@/lib/db";
import { clientIp, consumeRateLimit, rateLimitKey } from "./rate-limit.server.ts";
import { clearSignInAccountLimit } from "./auth-guard.server.ts";
import { weakPasswordReason } from "./password-policy.ts";
import { canonicalEmail } from "./email-identity.ts";
import { passwordResetMail } from "./mail.ts";

/** How long a reset link (operator-created or by mail) stays valid. */
export const RESET_LINK_HOURS = 24;

/** Public reset attempts per IP (DB-backed; holds across serverless instances). */
export const RESET_ATTEMPT_LIMIT = { windowSec: 15 * 60, max: 10 } as const;

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export type CreatedResetLink = { ok: true; token: string; expiresAt: string } | { ok: false; error: string };

/**
 * Create a one-time reset token for the account with this e-mail. Older unused
 * links for the same person stop working. Only the hash is stored.
 */
export async function createResetToken(sql: Sql, email: string, createdBy: string): Promise<CreatedResetLink> {
  const normalized = email.trim().toLowerCase();
  if (!normalized.includes("@")) return { ok: false, error: "Bitte eine E-Mail-Adresse eingeben." };
  const users = await sql<{ id: string }>`select id from "user" where lower(email) = ${normalized} limit 1`;
  const userId = users[0]?.id;
  if (!userId) return { ok: false, error: "Kein Konto mit dieser E-Mail-Adresse." };
  const accounts = await sql`
    select 1 from "account" where "userId" = ${userId} and "providerId" = 'credential' limit 1
  `;
  if (accounts.length === 0) return { ok: false, error: "Dieses Konto hat kein Passwort (andere Anmeldung)." };

  await sql`delete from vela_password_resets where user_id = ${userId} and used_at is null`;
  await sql`delete from vela_password_resets where created_at < now() - interval '8 days'`;
  const token = randomBytes(32).toString("base64url");
  const rows = await sql<{ expires_at: string | Date }>`
    insert into vela_password_resets (token_hash, user_id, created_by, expires_at)
    values (${hashToken(token)}, ${userId}, ${createdBy}, now() + make_interval(hours => ${RESET_LINK_HOURS}))
    returning expires_at
  `;
  const expires = rows[0]?.expires_at;
  return { ok: true, token, expiresAt: expires ? new Date(expires).toISOString() : "" };
}

export type ResetResult = { ok: true } | { ok: false; error: string };

/**
 * Set a new password with a valid link. Marks the link used and signs the
 * person out everywhere, so a stolen session can't stay logged in.
 * Rate-limited per client IP via the shared rateLimit table.
 */
export async function resetWithToken(
  sql: Sql,
  token: string,
  password: string,
  headers?: Headers | null,
): Promise<ResetResult> {
  if (password.length < 8) return { ok: false, error: "Das Passwort braucht mindestens 8 Zeichen." };
  if (password.length > 128) return { ok: false, error: "Das Passwort darf höchstens 128 Zeichen haben." };
  if (!token || token.length > 200) return { ok: false, error: "Dieser Link ist ungültig." };
  const weak = weakPasswordReason(password);
  if (weak) return { ok: false, error: weak };

  const allowed = await consumeRateLimit(
    sql,
    rateLimitKey("vela:password-reset", clientIp(headers)),
    RESET_ATTEMPT_LIMIT,
  );
  if (!allowed) {
    return { ok: false, error: "Zu viele Versuche. Bitte warte ein paar Minuten und öffne den Link nochmal." };
  }

  const claimed = await sql<{ user_id: string }>`
    update vela_password_resets set used_at = now()
    where token_hash = ${hashToken(token)} and used_at is null and expires_at > now()
    returning user_id
  `;
  const userId = claimed[0]?.user_id;
  if (!userId) return { ok: false, error: "Dieser Link ist abgelaufen oder wurde schon benutzt." };
  const hash = await hashPassword(password);
  const updated = await sql`
    update "account" set "password" = ${hash}, "updatedAt" = now()
    where "userId" = ${userId} and "providerId" = 'credential'
    returning 1
  `;
  if (updated.length === 0) return { ok: false, error: "Dieses Konto hat kein Passwort." };
  await sql`delete from "session" where "userId" = ${userId}`;
  // A reset is the way out of the wrong-password brake: sign-in works right away.
  try {
    const owner = await sql<{ email: string }>`select email from "user" where id = ${userId}`;
    if (owner[0]?.email) await clearSignInAccountLimit(sql, owner[0].email);
  } catch {
    // The brake ends on its own after 15 minutes.
  }
  return { ok: true };
}

/** "Passwort vergessen" mails per client IP and per address (like the confirmation mail). */
export const RESET_MAIL_IP_LIMIT = { windowSec: 60 * 60, max: 5 } as const;
export const RESET_MAIL_ADDRESS_LIMIT = { windowSec: 60 * 60, max: 3 } as const;

/** Same answer for every address, so nobody can test which addresses have an account. */
export const RESET_MAIL_SENT_TEXT =
  "Wenn es zu dieser Adresse ein Vela-Konto gibt, ist jetzt eine Mail mit einem Link unterwegs (24 Stunden gültig). Schau auch im Spam-Ordner nach.";

export type ResetMailResult = { ok: true; message: string } | { ok: false; error: string };

/**
 * Self-service "Passwort vergessen": creates the same one-time link the
 * operator can create on /admin/age and mails it to the account's address.
 * Unknown addresses and accounts without a password get the same answer and
 * no mail (no account enumeration); the limits apply to every address alike,
 * so they don't reveal anything either. A failed send is only logged.
 * `send` is injected (Resend in production, a recorder in tests).
 */
export async function requestResetMail(
  sql: Sql,
  email: string,
  opts: {
    headers?: Headers | null;
    origin: string;
    send: (to: string, mail: { subject: string; text: string; html: string }) => Promise<boolean>;
  },
): Promise<ResetMailResult> {
  const normalized = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) || normalized.length > 320) {
    return { ok: false, error: "Bitte gib die E-Mail-Adresse deines Kontos ein." };
  }
  const ipOk = await consumeRateLimit(sql, rateLimitKey("vela:reset-mail-ip", clientIp(opts.headers)), RESET_MAIL_IP_LIMIT);
  if (!ipOk) return { ok: false, error: "Zu viele Anfragen. Bitte warte eine Stunde und versuch es dann nochmal." };
  // Variants of one inbox (Gmail dots, +tags) share one counter.
  const addressKey = rateLimitKey("vela:reset-mail-address", canonicalEmail(normalized) || normalized);
  if (!(await consumeRateLimit(sql, addressKey, RESET_MAIL_ADDRESS_LIMIT))) {
    return { ok: false, error: "Zu viele Mails an diese Adresse. Warte bitte eine Stunde." };
  }
  const created = await createResetToken(sql, normalized, "mail");
  if (created.ok) {
    const link = `${opts.origin.replace(/\/+$/, "")}/passwort-neu?token=${created.token}`;
    const sent = await opts.send(normalized, passwordResetMail(link));
    // No address in the log; check the Resend dashboard (domain, key) when this shows up.
    if (!sent) console.warn("[vela] password reset mail was not accepted by Resend");
  }
  return { ok: true, message: RESET_MAIL_SENT_TEXT };
}

/** Wait until at least `ms` have passed since `startedAt`, so a sent mail and no mail take about as long. */
export async function padDuration(startedAt: number, ms: number, now: () => number = Date.now): Promise<void> {
  const rest = ms - (now() - startedAt);
  if (rest > 0) await new Promise((resolve) => setTimeout(resolve, rest));
}
