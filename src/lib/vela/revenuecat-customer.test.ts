import assert from "node:assert/strict";
import test from "node:test";
import { deleteRevenueCatCustomer, type DeletionFetch } from "./revenuecat-customer.ts";

function recorder(reply: { ok: boolean; status: number } | Error) {
  const calls: { url: string; init: RequestInit }[] = [];
  const fetch: DeletionFetch = async (url, init) => {
    calls.push({ url, init });
    if (reply instanceof Error) throw reply;
    return reply;
  };
  return { calls, fetch };
}

test("deletes the RevenueCat customer with the secret key", async () => {
  const { calls, fetch } = recorder({ ok: true, status: 200 });
  const out = await deleteRevenueCatCustomer("user/1 a", { key: " sk_secret123 ", fetch });
  assert.deepEqual(out, { result: "deleted", status: 200 });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.revenuecat.com/v1/subscribers/user%2F1%20a");
  assert.equal(calls[0].init.method, "DELETE");
  assert.equal((calls[0].init.headers as Record<string, string>).Authorization, "Bearer sk_secret123");
});

test("skips without a secret key and never calls RevenueCat", async () => {
  for (const key of [undefined, "", "  ", "appl_public123", "goog_public123"]) {
    const { calls, fetch } = recorder({ ok: true, status: 200 });
    assert.deepEqual(await deleteRevenueCatCustomer("u1", { key, fetch }), { result: "skipped", status: null });
    assert.equal(calls.length, 0);
  }
  const { calls, fetch } = recorder({ ok: true, status: 200 });
  assert.equal((await deleteRevenueCatCustomer("", { key: "sk_x", fetch })).result, "skipped");
  assert.equal(calls.length, 0);
});

test("unknown customer counts as already gone, errors never throw", async () => {
  assert.deepEqual(await deleteRevenueCatCustomer("u1", { key: "sk_x", fetch: recorder({ ok: false, status: 404 }).fetch }), {
    result: "absent",
    status: 404,
  });
  assert.deepEqual(await deleteRevenueCatCustomer("u1", { key: "sk_x", fetch: recorder({ ok: false, status: 500 }).fetch }), {
    result: "failed",
    status: 500,
  });
  assert.deepEqual(await deleteRevenueCatCustomer("u1", { key: "sk_x", fetch: recorder(new Error("offline")).fetch }), {
    result: "failed",
    status: null,
  });
});

test("a hanging RevenueCat request is aborted after the timeout", async () => {
  const fetch: DeletionFetch = (_url, init) =>
    new Promise((_resolve, reject) => {
      init.signal?.addEventListener("abort", () => reject(new Error("aborted")));
    });
  const started = Date.now();
  const out = await deleteRevenueCatCustomer("u1", { key: "sk_x", fetch, timeoutMs: 30 });
  assert.deepEqual(out, { result: "failed", status: null });
  assert.ok(Date.now() - started < 2_000);
});
