import { createHmac, timingSafeEqual } from "node:crypto";

export const PLUS_PRICE_CENTS = 500;
export const PLUS_CURRENCY = "eur";

export type StripeParams = Record<string, string | number | boolean | undefined | null>;

/**
 * Builds the Stripe Checkout Session parameters for VELA+ (subscription mode).
 * Omits `payment_method_types` so Stripe's hosted Checkout automatically shows
 * every payment method enabled in the Stripe Dashboard (card, Apple Pay, Google Pay, …).
 */
export function buildCheckoutParams(input: {
  userId: string;
  email: string | null;
  customerId?: string | null;
  origin: string;
  priceId?: string | null;
}): StripeParams {
  const params: StripeParams = {
    mode: "subscription",
    client_reference_id: input.userId,
    "metadata[user_id]": input.userId,
    "subscription_data[metadata][user_id]": input.userId,
    "line_items[0][quantity]": 1,
    success_url: `${input.origin}/?plus=success`,
    cancel_url: `${input.origin}/?plus=cancel`,
    locale: "de",
    "custom_text[submit][message]":
      "Mit dem Abschluss verlangst du, dass VELA+ sofort startet. Du kannst innerhalb von 14 Tagen widerrufen und zahlst dann nur anteilig. Kündigen geht jederzeit zum Ende des Monats. Details: Abo-Bedingungen in der App (/agb).",
  };
  if (input.priceId) {
    params["line_items[0][price]"] = input.priceId;
  } else {
    params["line_items[0][price_data][currency]"] = PLUS_CURRENCY;
    params["line_items[0][price_data][unit_amount]"] = PLUS_PRICE_CENTS;
    params["line_items[0][price_data][recurring][interval]"] = "month";
    params["line_items[0][price_data][product_data][name]"] = "VELA+";
  }
  if (input.customerId) params.customer = input.customerId;
  else if (input.email) params.customer_email = input.email;
  return params;
}

/**
 * Resolves the public origin for Stripe return URLs from the incoming request
 * headers so both veladating.vercel.app and vela-sable-six.vercel.app return
 * users to the exact domain they started Checkout or Billing Portal from.
 */
export function resolveOrigin(
  requestUrl: string | null,
  forwardedHost: string | null,
  forwardedProto: string | null,
  fallback = "",
): string {
  if (requestUrl) {
    const url = new URL(requestUrl);
    const host = (forwardedHost?.split(",")[0]?.trim() || url.host).trim();
    const proto = (forwardedProto?.split(",")[0]?.trim() || url.protocol.replace(":", "")).trim();
    if (host) return `${proto}://${host}`;
  }
  return fallback;
}

/**
 * Verifies the `Stripe-Signature` header (HMAC-SHA256 over "t.payload").
 * Returns false for anything missing, malformed, stale or wrong.
 */
export function verifySignature(
  payload: string,
  header: string | null,
  secret: string,
  toleranceSeconds = 300,
  now = Math.floor(Date.now() / 1000),
): boolean {
  if (!header) return false;
  let timestamp: string | undefined;
  const signatures: string[] = [];
  for (const part of header.split(",")) {
    const [k, v] = part.split("=", 2).map((s) => s?.trim());
    if (k === "t") timestamp = v;
    else if (k === "v1" && v) signatures.push(v);
  }
  if (!timestamp || !/^\d+$/.test(timestamp) || signatures.length === 0) return false;
  if (Math.abs(now - Number(timestamp)) > toleranceSeconds) return false;
  const expected = Buffer.from(
    createHmac("sha256", secret).update(`${timestamp}.${payload}`, "utf8").digest("hex"),
    "utf8",
  );
  return signatures.some((sig) => {
    const given = Buffer.from(sig, "utf8");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}
