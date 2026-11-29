/**
 * E-mail confirmation for VELA accounts, sent through Resend's HTTP API
 * (no SDK). Stays completely off until RESEND_API_KEY (re_…) and MAIL_FROM
 * (an address on a domain verified at Resend) are both set: then new accounts
 * get a confirmation link and unconfirmed accounts can browse but not send
 * sparks or messages (fake addresses would otherwise make a ban by e-mail
 * pointless). Pure and injectable so it can be tested without network.
 *
 * The same service sends "Passwort vergessen" links (password-reset.server.ts).
 *
 * Never throws: a mail problem must not break sign-up.
 */
export type MailConfig = { key: string; from: string };

export type MailFetch = (url: string, init: RequestInit) => Promise<{ ok: boolean; status: number }>;

/** Mail settings, or null while e-mail confirmation is off. */
export function mailConfigFrom(env: Record<string, string | undefined>): MailConfig | null {
  const key = env.RESEND_API_KEY?.trim();
  const from = env.MAIL_FROM?.trim();
  if (!key || !key.startsWith("re_")) return null;
  // "VELA <hallo@example.at>" or "hallo@example.at"; no line breaks (header injection).
  if (!from || /[\r\n]/.test(from) || !/^([^<>@]*<)?[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+>?$/.test(from)) return null;
  return { key, from };
}

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);
}

/** Subject, plain text and HTML of the confirmation mail. */
export function verificationMail(url: string): { subject: string; text: string; html: string } {
  const subject = "Bestätige deine E-Mail-Adresse für Vela";
  const text = [
    "Hallo,",
    "",
    "bitte bestätige deine E-Mail-Adresse für Vela mit diesem Link (24 Stunden gültig):",
    url,
    "",
    "Erst danach kannst du Funken und Nachrichten senden.",
    "Hast du dich nicht bei Vela registriert? Dann ignorier diese Mail einfach, es passiert nichts.",
    "",
    "Vela",
  ].join("\n");
  const safe = escapeHtml(url);
  const html =
    `<p>Hallo,</p>` +
    `<p>bitte bestätige deine E-Mail-Adresse für Vela (der Link gilt 24 Stunden):</p>` +
    `<p><a href="${safe}">E-Mail-Adresse bestätigen</a></p>` +
    `<p>Falls der Knopf nicht geht, kopier diesen Link in den Browser:<br>${safe}</p>` +
    `<p>Erst danach kannst du Funken und Nachrichten senden. Hast du dich nicht bei Vela registriert? ` +
    `Dann ignorier diese Mail einfach, es passiert nichts.</p><p>Vela</p>`;
  return { subject, text, html };
}

/** Subject, plain text and HTML of the "Passwort vergessen" mail (link to /passwort-neu). */
export function passwordResetMail(url: string): { subject: string; text: string; html: string } {
  const subject = "Neues Passwort für Vela";
  const text = [
    "Hallo,",
    "",
    "mit diesem Link setzt du ein neues Passwort für dein Vela-Konto (24 Stunden gültig, nur einmal):",
    url,
    "",
    "Danach wirst du auf allen Geräten abgemeldet und meldest dich mit dem neuen Passwort an.",
    "Hast du das nicht angefordert? Dann ignorier diese Mail einfach, dein Passwort bleibt, wie es ist.",
    "",
    "Vela",
  ].join("\n");
  const safe = escapeHtml(url);
  const html =
    `<p>Hallo,</p>` +
    `<p>mit diesem Link setzt du ein neues Passwort für dein Vela-Konto (24 Stunden gültig, nur einmal):</p>` +
    `<p><a href="${safe}">Neues Passwort setzen</a></p>` +
    `<p>Falls der Knopf nicht geht, kopier diesen Link in den Browser:<br>${safe}</p>` +
    `<p>Danach wirst du auf allen Geräten abgemeldet. Hast du das nicht angefordert? ` +
    `Dann ignorier diese Mail einfach, dein Passwort bleibt, wie es ist.</p><p>Vela</p>`;
  return { subject, text, html };
}

/** Send one mail. Resolves true when Resend accepted it. */
export async function sendMail(
  config: MailConfig,
  mail: { to: string; subject: string; text: string; html: string },
  opts: { fetch?: MailFetch; timeoutMs?: number } = {},
): Promise<boolean> {
  const to = mail.to.trim();
  if (!to.includes("@") || /[\r\n,;]/.test(to)) return false;
  const doFetch: MailFetch = opts.fetch ?? ((url, init) => fetch(url, init));
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), opts.timeoutMs ?? 8_000);
  try {
    const res = await doFetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${config.key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: config.from, to: [to], subject: mail.subject, text: mail.text, html: mail.html }),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
