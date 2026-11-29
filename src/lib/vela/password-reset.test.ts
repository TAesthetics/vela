// "Passwort vergessen" by mail: same answer for every address, limits, and the
// mailed link works with the existing /passwort-neu flow. Runs on PGLite.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import type { Sql } from "../db.ts";
import {
  RESET_MAIL_ADDRESS_LIMIT,
  RESET_MAIL_IP_LIMIT,
  RESET_MAIL_SENT_TEXT,
  padDuration,
  requestResetMail,
  resetWithToken,
} from "./password-reset.server.ts";
import { passwordResetMail } from "./mail.ts";

async function withDb(run: (sql: Sql) => Promise<void>) {
  const { PGlite } = await import("@electric-sql/pglite");
  const db = new PGlite();
  try {
    await db.exec(`
      create table "user" (id text primary key, email text not null);
      create table "account" ("userId" text not null, "providerId" text not null, "password" text, "updatedAt" timestamptz);
      create table "session" (id text primary key, "userId" text not null);
      create table "rateLimit" (id text primary key, key text not null unique, count integer not null, "lastRequest" bigint not null);
      create table vela_password_resets (
        token_hash text primary key, user_id text not null references "user" (id) on delete cascade,
        created_by text, created_at timestamptz not null default now(), expires_at timestamptz not null, used_at timestamptz
      );
      insert into "user" values ('u1', 'mia@example.org'), ('u2', 'oauth@example.org');
      insert into "account" values ('u1', 'credential', 'old-hash', now()), ('u2', 'google', null, now());
      insert into "session" values ('s1', 'u1');
    `);
    const sql = (async (strings: TemplateStringsArray, ...values: unknown[]) => {
      const text = strings.reduce((acc, part, i) => acc + `$${i}` + part);
      return (await db.query(text, values)).rows;
    }) as unknown as Sql;
    await run(sql);
  } finally {
    await db.close();
  }
}

function mailbox() {
  const sent: { to: string; subject: string; text: string }[] = [];
  const send = async (to: string, mail: { subject: string; text: string; html: string }) => {
    sent.push({ to, subject: mail.subject, text: mail.text });
    return true;
  };
  return { sent, send };
}

const ip = (addr: string) => new Headers({ "x-forwarded-for": addr });

describe("Passwort vergessen per Mail", () => {
  it("mails a working one-time link, and the new password signs everyone out", async () => {
    await withDb(async (sql) => {
      const { sent, send } = mailbox();
      const result = await requestResetMail(sql, "  Mia@Example.org ", { headers: ip("203.0.113.1"), origin: "https://vela.example/", send });
      assert.deepEqual(result, { ok: true, message: RESET_MAIL_SENT_TEXT });
      assert.equal(sent.length, 1);
      assert.equal(sent[0].to, "mia@example.org");
      const token = /https:\/\/vela\.example\/passwort-neu\?token=([A-Za-z0-9_-]+)/.exec(sent[0].text)?.[1];
      assert.ok(token, sent[0].text);
      const stored = await sql<{ token_hash: string; created_by: string }>`select token_hash, created_by from vela_password_resets`;
      assert.equal(stored.length, 1);
      assert.equal(stored[0].created_by, "mail");
      assert.notEqual(stored[0].token_hash, token);

      assert.deepEqual(await resetWithToken(sql, token, "Kirschbaum-Abend-73", ip("203.0.113.1")), { ok: true });
      const account = await sql<{ password: string }>`select "password" from "account" where "userId" = 'u1'`;
      assert.notEqual(account[0].password, "old-hash");
      assert.equal((await sql`select 1 from "session"`).length, 0);
      const again = await resetWithToken(sql, token, "Kirschbaum-Abend-74", ip("203.0.113.1"));
      assert.equal(again.ok, false);
    });
  });

  it("answers unknown addresses and accounts without a password exactly the same, without a mail", async () => {
    await withDb(async (sql) => {
      const { sent, send } = mailbox();
      const known = await requestResetMail(sql, "mia@example.org", { headers: ip("203.0.113.2"), origin: "https://vela.example", send });
      const unknown = await requestResetMail(sql, "niemand@example.org", { headers: ip("203.0.113.3"), origin: "https://vela.example", send });
      const oauth = await requestResetMail(sql, "oauth@example.org", { headers: ip("203.0.113.4"), origin: "https://vela.example", send });
      assert.deepEqual(unknown, known);
      assert.deepEqual(oauth, known);
      assert.equal(sent.length, 1);
      assert.equal((await sql`select 1 from vela_password_resets`).length, 1);
    });
  });

  it("a newer link replaces the older one, and a failed send still gives the same answer", async () => {
    await withDb(async (sql) => {
      const { sent, send } = mailbox();
      await requestResetMail(sql, "mia@example.org", { headers: ip("203.0.113.5"), origin: "https://vela.example", send });
      const first = /token=([A-Za-z0-9_-]+)/.exec(sent[0].text)?.[1] ?? "";
      const warn = console.warn;
      console.warn = () => undefined;
      try {
        const failed = await requestResetMail(sql, "mia@example.org", {
          headers: ip("203.0.113.5"),
          origin: "https://vela.example",
          send: async () => false,
        });
        assert.deepEqual(failed, { ok: true, message: RESET_MAIL_SENT_TEXT });
      } finally {
        console.warn = warn;
      }
      const old = await resetWithToken(sql, first, "Kirschbaum-Abend-73", ip("203.0.113.5"));
      assert.equal(old.ok, false);
    });
  });

  it("limits mails per address (also Gmail variants) and per IP, for every address alike", async () => {
    await withDb(async (sql) => {
      const { sent, send } = mailbox();
      const opts = (n: number) => ({ headers: ip(`198.51.100.${n}`), origin: "https://vela.example", send });
      const variants = ["mia.x@gmail.com", "miax@gmail.com", "m.i.a.x+1@googlemail.com", "miax@gmail.com"];
      const answers = [];
      for (let i = 0; i < variants.length; i++) answers.push(await requestResetMail(sql, variants[i], opts(i)));
      assert.equal(RESET_MAIL_ADDRESS_LIMIT.max, 3);
      assert.ok(answers.slice(0, 3).every((a) => a.ok));
      assert.deepEqual(answers[3], { ok: false, error: "Zu viele Mails an diese Adresse. Warte bitte eine Stunde." });

      const one = { headers: ip("198.51.100.200"), origin: "https://vela.example", send };
      for (let i = 0; i < RESET_MAIL_IP_LIMIT.max; i++) assert.ok((await requestResetMail(sql, `p${i}@example.org`, one)).ok);
      const blocked = await requestResetMail(sql, "mia@example.org", one);
      assert.equal(blocked.ok, false);
      assert.equal(sent.length, 0);
    });
  });

  it("refuses input that is not an e-mail address before touching anything", async () => {
    await withDb(async (sql) => {
      const { send } = mailbox();
      for (const bad of ["", "kein-at", "a@b", "a b@example.org", `${"x".repeat(320)}@example.org`]) {
        const res = await requestResetMail(sql, bad, { origin: "https://vela.example", send });
        assert.equal(res.ok, false, bad);
      }
      assert.equal((await sql`select 1 from "rateLimit"`).length, 0);
    });
  });
});

describe("reset mail text and timing", () => {
  it("escapes the link in the HTML mail", () => {
    const mail = passwordResetMail('https://vela.example/passwort-neu?token=a"<b>');
    assert.match(mail.subject, /Passwort/);
    assert.match(mail.html, /token=a&quot;&lt;b&gt;/);
    assert.doesNotMatch(mail.html, /<b>/);
    assert.match(mail.text, /24 Stunden/);
  });

  it("pads short answers to the same minimum duration", async () => {
    let t = 1000;
    const started = Date.now();
    await padDuration(started, 30);
    assert.ok(Date.now() - started >= 25);
    // Already slower than the minimum: no extra wait.
    const before = Date.now();
    await padDuration(0, 10, () => (t += 100));
    assert.ok(Date.now() - before < 20);
  });

  it("is offered on the login screen only with a mail service, with the operator address as fallback", () => {
    const panel = readFileSync(new URL("../../components/vela/signin.tsx", import.meta.url), "utf8");
    assert.match(panel, /passwordResetMailAvailable\(\)/);
    assert.match(panel, /mode === "signin" && !forgot && resetByMail/);
    assert.match(panel, /mode === "signin" && !forgot && !resetByMail/);
    const fn = readFileSync(new URL("./password-reset.ts", import.meta.url), "utf8");
    // The link origin comes from the configured public URL, not a client header.
    assert.match(fn, /selfHostedPublicUrl\(\) \?\?/);
    assert.doesNotMatch(fn, /x-forwarded-host/);
    assert.match(fn, /padDuration\(startedAt, 1500\)/);
  });
});
