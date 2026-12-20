import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { emptySnapshot, FREE_SWIPES, PLUS_PRICE_LABEL } from "./data.ts";
import {
  buildCheckoutParams,
  PLUS_CURRENCY,
  PLUS_PRICE_CENTS,
  resolveOrigin,
  verifySignature,
} from "./stripe-helpers.ts";

describe("Vela+ pricing and free daily swipe limit", () => {
  it("charges 5 EUR / month and allows 20 free daily swipes", () => {
    assert.equal(PLUS_PRICE_CENTS, 500);
    assert.equal(PLUS_CURRENCY, "eur");
    assert.equal(PLUS_PRICE_LABEL, "5 €");
    assert.equal(FREE_SWIPES, 20);
    assert.equal(emptySnapshot().swipesLeft, 20);
  });
});

describe("buildCheckoutParams", () => {
  it("uses 500 cents EUR monthly inline when STRIPE_PRICE_ID is unset and leaves payment methods automatic", () => {
    const params = buildCheckoutParams({
      userId: "user_123",
      email: "test@example.com",
      origin: "https://veladating.vercel.app",
    });
    assert.equal(params.mode, "subscription");
    assert.equal(params["line_items[0][price_data][currency]"], "eur");
    assert.equal(params["line_items[0][price_data][unit_amount]"], 500);
    assert.equal(params["line_items[0][price_data][recurring][interval]"], "month");
    assert.equal(params["line_items[0][price_data][product_data][name]"], "VELA+");
    assert.equal(params["line_items[0][price]"], undefined);
    assert.equal(params.payment_method_types, undefined);
    assert.equal(params.customer_email, "test@example.com");
    assert.equal(params.customer, undefined);
    assert.equal(params.success_url, "https://veladating.vercel.app/?plus=success");
    assert.equal(params.cancel_url, "https://veladating.vercel.app/?plus=cancel");
  });

  it("uses STRIPE_PRICE_ID when configured and reuses existing customer id", () => {
    const params = buildCheckoutParams({
      userId: "user_123",
      email: "test@example.com",
      customerId: "cus_existing",
      origin: "https://vela-sable-six.vercel.app",
      priceId: "price_live_5eur",
    });
    assert.equal(params["line_items[0][price]"], "price_live_5eur");
    assert.equal(params["line_items[0][price_data][unit_amount]"], undefined);
    assert.equal(params.customer, "cus_existing");
    assert.equal(params.customer_email, undefined);
    assert.equal(params.success_url, "https://vela-sable-six.vercel.app/?plus=success");
    assert.equal(params.cancel_url, "https://vela-sable-six.vercel.app/?plus=cancel");
  });
});

describe("resolveOrigin", () => {
  it("preserves both veladating.vercel.app and vela-sable-six.vercel.app behind proxies", () => {
    assert.equal(
      resolveOrigin("http://127.0.0.1:3000/api", "veladating.vercel.app", "https"),
      "https://veladating.vercel.app",
    );
    assert.equal(
      resolveOrigin("http://127.0.0.1:3000/api", "vela-sable-six.vercel.app, proxy.internal", "https, http"),
      "https://vela-sable-six.vercel.app",
    );
    assert.equal(
      resolveOrigin("https://veladating.vercel.app/login", null, null),
      "https://veladating.vercel.app",
    );
    assert.equal(
      resolveOrigin(null, null, null, "https://veladating.vercel.app"),
      "https://veladating.vercel.app",
    );
  });
});

describe("verifySignature", () => {
  const secret = "whsec_test_secret";
  const body = JSON.stringify({ id: "evt_1", type: "checkout.session.completed" });
  const sign = (t: number, payload = body, key = secret) => {
    const v1 = createHmac("sha256", key).update(`${t}.${payload}`, "utf8").digest("hex");
    return `t=${t},v1=${v1}`;
  };

  it("accepts a valid Stripe signature within the tolerance window", () => {
    assert.equal(verifySignature(body, sign(1000), secret, 300, 1120), true);
  });

  it("rejects missing, tampered, expired, or wrong-secret signatures", () => {
    assert.equal(verifySignature(body, null, secret, 300, 1120), false);
    assert.equal(verifySignature(`${body} `, sign(1000), secret, 300, 1120), false);
    assert.equal(verifySignature(body, sign(1000, body, "whsec_wrong"), secret, 300, 1120), false);
    assert.equal(verifySignature(body, sign(1000), secret, 300, 1401), false);
    assert.equal(verifySignature(body, "t=1000", secret, 300, 1120), false);
  });
});
