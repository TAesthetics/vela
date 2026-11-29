import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { mailConfigFrom, sendMail, verificationMail, type MailFetch } from "./mail.ts";

function recorder(reply: { ok: boolean; status: number } | Error) {
  const calls: { url: string; init: RequestInit }[] = [];
  const fetch: MailFetch = async (url, init) => {
    calls.push({ url, init });
    if (reply instanceof Error) throw reply;
    return reply;
  };
  return { calls, fetch };
}

test("e-mail confirmation stays off until a Resend key and a sender are set", () => {
  assert.equal(mailConfigFrom({}), null);
  assert.equal(mailConfigFrom({ RESEND_API_KEY: "re_abc" }), null);
  assert.equal(mailConfigFrom({ MAIL_FROM: "hallo@vela.example" }), null);
  assert.equal(mailConfigFrom({ RESEND_API_KEY: "sk_abc", MAIL_FROM: "hallo@vela.example" }), null);
  assert.equal(mailConfigFrom({ RESEND_API_KEY: "re_abc", MAIL_FROM: "keine-adresse" }), null);
  assert.equal(mailConfigFrom({ RESEND_API_KEY: "re_abc", MAIL_FROM: "a@b.at\nBcc: x@y.at" }), null);
  assert.deepEqual(mailConfigFrom({ RESEND_API_KEY: " re_abc ", MAIL_FROM: " Vela <hallo@vela.example> " }), {
    key: "re_abc",
    from: "Vela <hallo@vela.example>",
  });
  assert.ok(mailConfigFrom({ RESEND_API_KEY: "re_abc", MAIL_FROM: "hallo@vela.example" }));
});

test("sends one mail through Resend with the key and the link", async () => {
  const { calls, fetch } = recorder({ ok: true, status: 200 });
  const mail = verificationMail("https://vela.example/api/auth/verify-email?token=t&callbackURL=%2F");
  const ok = await sendMail({ key: "re_abc", from: "Vela <hallo@vela.example>" }, { to: " a@b.at ", ...mail }, { fetch });
  assert.equal(ok, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.resend.com/emails");
  assert.equal(calls[0].init.method, "POST");
  assert.equal((calls[0].init.headers as Record<string, string>).Authorization, "Bearer re_abc");
  const body = JSON.parse(String(calls[0].init.body));
  assert.deepEqual(body.to, ["a@b.at"]);
  assert.equal(body.from, "Vela <hallo@vela.example>");
  assert.match(body.text, /verify-email\?token=t/);
  assert.match(body.html, /token=t&amp;callbackURL/);
});

test("mail errors never throw and odd recipients are refused", async () => {
  const config = { key: "re_abc", from: "hallo@vela.example" };
  const mail = verificationMail("https://vela.example/x");
  assert.equal(await sendMail(config, { to: "a@b.at", ...mail }, { fetch: recorder({ ok: false, status: 422 }).fetch }), false);
  assert.equal(await sendMail(config, { to: "a@b.at", ...mail }, { fetch: recorder(new Error("offline")).fetch }), false);
  for (const to of ["", "keine", "a@b.at, c@d.at", "a@b.at\nBcc: c@d.at"]) {
    const { calls, fetch } = recorder({ ok: true, status: 200 });
    assert.equal(await sendMail(config, { to, ...mail }, { fetch }), false);
    assert.equal(calls.length, 0);
  }
});

test("the link is escaped in the HTML mail", () => {
  const { html, subject } = verificationMail('https://x.example/?a="<script>');
  assert.ok(!html.includes("<script>"));
  assert.match(html, /&quot;&lt;script&gt;/);
  assert.match(subject, /Bestätige/);
});

test("unconfirmed accounts can't spark or write, and only while mail is on", () => {
  const api = readFileSync(new URL("./api.ts", import.meta.url), "utf8");
  const helper = api.slice(api.indexOf("async function emailUnconfirmed("), api.indexOf("async function ageVerified("));
  assert.match(helper, /if \(!mailConfigFrom\(process\.env\)\) return false;/);
  const swipe = api.slice(api.indexOf("export const swipe"), api.indexOf("export const undoPass"));
  const gate = swipe.indexOf('direction === "spark" && (await emailUnconfirmed(sql, context.userId))');
  assert.ok(gate > 0 && gate < swipe.indexOf("insert into vela_swipes"), "spark gate before any insert");
  const send = api.slice(api.indexOf("export const sendMessage"), api.indexOf("export const setPlus"));
  const sendGate = send.indexOf("await emailUnconfirmed(sql, context.userId)");
  assert.ok(sendGate > 0 && sendGate < send.indexOf("insert into vela_messages"), "message gate before the insert");
  const auth = readFileSync(new URL("../auth/server.ts", import.meta.url), "utf8");
  assert.match(auth, /requireEmailVerification: false/, "sign-in keeps working without a confirmed address");
  assert.match(auth, /\.\.\.\(mailConfig\s*\?\s*\{\s*emailVerification:/);
});
