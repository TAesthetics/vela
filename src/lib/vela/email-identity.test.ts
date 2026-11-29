import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CANONICAL_EMAIL_SQL, canonicalEmail, emailIdentities, legacyNormalizedEmail } from "./email-identity.ts";

const SAMPLES = [
  "mia@gmail.com",
  "M.I.A@Gmail.com",
  "mia+vela@gmail.com",
  "m.ia+x+y@googlemail.com",
  " Mia@GoogleMail.COM ",
  "mia@example.org",
  "m.ia@example.org",
  "Mia+news@Example.org",
  "first.last@gmx.at",
  "...@gmail.com",
  "+tag@example.org",
  "kein-at-zeichen",
  "a@b@c.de",
];

describe("canonical e-mail (one inbox, one address)", () => {
  it("drops +tags everywhere and dots only at Gmail", () => {
    assert.equal(canonicalEmail("M.I.A@Gmail.com"), "mia@gmail.com");
    assert.equal(canonicalEmail("m.ia+x+y@googlemail.com"), "mia@gmail.com");
    assert.equal(canonicalEmail(" Mia+news@Example.org "), "mia@example.org");
    // Other providers may treat dots as different people: keep them.
    assert.equal(canonicalEmail("first.last@gmx.at"), "first.last@gmx.at");
    assert.notEqual(canonicalEmail("m.ia@example.org"), canonicalEmail("mia@example.org"));
  });

  it("gives nothing for addresses without a usable local part or domain", () => {
    assert.equal(canonicalEmail("...@gmail.com"), "");
    assert.equal(canonicalEmail("+tag@example.org"), "");
    assert.equal(canonicalEmail("kein-at-zeichen"), "");
  });

  it("stores only the canonical form, looks up the old one too", () => {
    assert.equal(legacyNormalizedEmail("M.I.A+x@Gmail.com"), "m.i.a@gmail.com");
    assert.deepEqual(emailIdentities("M.I.A+x@Gmail.com", "remember"), ["email:mia@gmail.com"]);
    assert.deepEqual(emailIdentities("M.I.A+x@Gmail.com", "carry"), ["email:mia@gmail.com", "email:m.i.a@gmail.com"]);
    // Same form: no duplicate lookup.
    assert.deepEqual(emailIdentities("mia+x@example.org", "carry"), ["email:mia@example.org"]);
    assert.deepEqual(emailIdentities("+x@example.org", "remember"), ["email:@example.org"]);
  });

  it("the SQL expression matches the JS version (PGLite)", async () => {
    const { PGlite } = await import("@electric-sql/pglite");
    const db = new PGlite();
    try {
      await db.exec(`create table "user" (email text)`);
      for (const email of SAMPLES) await db.query(`insert into "user" (email) values ($1)`, [email]);
      const rows = await db.query<{ email: string; canonical: string }>(
        `select email, ${CANONICAL_EMAIL_SQL} as canonical from "user"`,
      );
      assert.equal(rows.rows.length, SAMPLES.length);
      for (const row of rows.rows) {
        const js = canonicalEmail(row.email);
        // Only usable addresses are ever looked up.
        if (js) assert.equal(row.canonical, js, row.email);
      }
    } finally {
      await db.close();
    }
  });

  it("the suspension memory uses the canonical form", () => {
    const src = readFileSync(new URL("./age-review.server.ts", import.meta.url), "utf8");
    assert.match(src, /emailIdentities\(row\.email \?\? row\.accountId, purpose\)/);
    const remember = src.slice(src.indexOf("export async function rememberSuspendedIdentity"));
    assert.match(remember.slice(0, remember.indexOf("\n}\n")), /identityHashes\(sql, userId, "remember"\)/);
    const carry = src.slice(src.indexOf("export async function carryOverSuspension"));
    assert.match(carry.slice(0, carry.indexOf("\n}\n")), /identityHashes\(sql, userId, "carry"\)/);
    assert.doesNotMatch(src, /function normalizeEmail/);
  });
});

describe("sign-up with a variant of an existing address", () => {
  const post = (path: string, body: string) =>
    new Request(`https://vela.example${path}`, { method: "POST", body, headers: { "content-type": "application/json" } });
  const fakeSql = (rows: { email: string }[], seen: unknown[][] = []) => async () =>
    ({
      query: async (_text: string, params: unknown[]) => {
        seen.push(params);
        return rows;
      },
    }) as never;

  it("refuses a variant without naming the existing address", async () => {
    const { emailVariantRejected, EMAIL_VARIANT_MESSAGE } = await import("./auth-guard.server.ts");
    const seen: unknown[][] = [];
    const req = post("/api/auth/sign-up/email", '{"email":" M.I.A+2@googlemail.com ","password":"x"}');
    const res = await emailVariantRejected(req, fakeSql([{ email: "mia@gmail.com" }], seen));
    assert.ok(res);
    assert.equal(res.status, 409);
    const body = (await res.json()) as { code: string; message: string };
    assert.equal(body.code, "EMAIL_VARIANT_EXISTS");
    assert.equal(body.message, EMAIL_VARIANT_MESSAGE);
    assert.doesNotMatch(body.message, /mia/);
    assert.deepEqual(seen, [["mia@gmail.com", "m.i.a+2@googlemail.com"]]);
    // Better Auth can still read the body.
    assert.match(await req.text(), /googlemail/);
  });

  it("lets new addresses, other endpoints and DB errors through", async () => {
    const { emailVariantRejected } = await import("./auth-guard.server.ts");
    assert.equal(await emailVariantRejected(post("/api/auth/sign-up/email", '{"email":"neu@example.org"}'), fakeSql([])), null);
    assert.equal(await emailVariantRejected(post("/api/auth/sign-in/email", '{"email":"mia@gmail.com"}'), fakeSql([{ email: "x" }])), null);
    assert.equal(await emailVariantRejected(post("/api/auth/sign-up/email", "kein json"), fakeSql([{ email: "x" }])), null);
    assert.equal(await emailVariantRejected(post("/api/auth/sign-up/email", '{"email":"...@gmail.com"}'), fakeSql([{ email: "x" }])), null);
    const broken = async () => {
      throw new Error("db down");
    };
    assert.equal(await emailVariantRejected(post("/api/auth/sign-up/email", '{"email":"mia@gmail.com"}'), broken as never), null);
  });

  it("runs before Better Auth on every sign-up, and the app shows the message", () => {
    const route = readFileSync(new URL("../../routes/api/auth/$.ts", import.meta.url), "utf8");
    const check = route.indexOf("emailVariantRejected(request, getSql)");
    assert.ok(check > 0 && check < route.lastIndexOf("return auth.handler(request)"));
    // Not only behind the rate-limit switch (the preview has no limiter).
    assert.ok(check > route.indexOf("weakPasswordRejected(request)"));
    const client = readFileSync(new URL("../auth/client.ts", import.meta.url), "utf8");
    assert.match(client, /code === "EMAIL_VARIANT_EXISTS"/);
  });
});
