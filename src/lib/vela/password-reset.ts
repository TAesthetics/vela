import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getSql } from "@/lib/db";

/** Public: set a new password with an operator-created one-time link. */
export const resetPasswordWithLink = createServerFn({ method: "POST" })
  .validator((input: { token?: string; password?: string }) => input)
  .handler(async ({ data }) => {
    const sql = await getSql();
    const reset = await import("@/lib/vela/password-reset.server");
    return reset.resetWithToken(
      sql,
      String(data?.token ?? ""),
      String(data?.password ?? ""),
      getRequest()?.headers ?? null,
    );
  });

/** Public: true while "Passwort vergessen" can send a mail (RESEND_API_KEY + MAIL_FROM, see mail.ts). */
export const passwordResetMailAvailable = createServerFn({ method: "GET" }).handler(async () => {
  const { mailConfigFrom } = await import("@/lib/vela/mail");
  return mailConfigFrom(process.env) !== null;
});

/**
 * Public: mail a one-time reset link to this address if it has an account
 * with a password. Same answer either way (see requestResetMail).
 */
export const requestPasswordResetMail = createServerFn({ method: "POST" })
  .validator((input: { email?: string }) => input)
  .handler(async ({ data }) => {
    const startedAt = Date.now();
    const { mailConfigFrom, sendMail } = await import("@/lib/vela/mail");
    const config = mailConfigFrom(process.env);
    if (!config) return { ok: false as const, error: "Zurücksetzen per Mail ist gerade aus." };
    const request = getRequest();
    const { selfHostedPublicUrl } = await import("@/lib/env.server");
    // The configured public address, never a client-sent Host header (the link carries the token).
    const origin = selfHostedPublicUrl() ?? (request ? new URL(request.url).origin : "");
    if (!origin) return { ok: false as const, error: "Zurücksetzen per Mail ist gerade aus." };
    const sql = await getSql();
    const reset = await import("@/lib/vela/password-reset.server");
    const result = await reset.requestResetMail(sql, String(data?.email ?? ""), {
      headers: request?.headers ?? null,
      origin,
      send: (to, mail) => sendMail(config, { to, ...mail }),
    });
    await reset.padDuration(startedAt, 1500);
    return result;
  });
