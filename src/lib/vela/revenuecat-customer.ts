/**
 * Delete a customer at RevenueCat when the VELA account is deleted
 * (DSGVO Art. 17, RevenueCat is our processor). Pure and injectable so it can
 * be tested without network; the server wrapper passes the secret key.
 *
 * Never throws: account deletion must not depend on RevenueCat being reachable.
 */
export type CustomerDeletion = "deleted" | "absent" | "skipped" | "failed";

export type DeletionFetch = (url: string, init: RequestInit) => Promise<{ ok: boolean; status: number }>;

export async function deleteRevenueCatCustomer(
  appUserId: string,
  opts: { key: string | undefined; fetch?: DeletionFetch; timeoutMs?: number },
): Promise<{ result: CustomerDeletion; status: number | null }> {
  const key = opts.key?.trim();
  // Not set up, or a public SDK key pasted by mistake (those can't delete): nothing to do.
  if (!key || !key.startsWith("sk_") || !appUserId) return { result: "skipped", status: null };
  const doFetch: DeletionFetch = opts.fetch ?? ((url, init) => fetch(url, init));
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), opts.timeoutMs ?? 5_000);
  try {
    const res = await doFetch(`https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(appUserId)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
      signal: controller.signal,
    });
    if (res.ok) return { result: "deleted", status: res.status };
    // Never bought or opened the in-app shop: no customer there.
    if (res.status === 404) return { result: "absent", status: res.status };
    return { result: "failed", status: res.status };
  } catch {
    return { result: "failed", status: null };
  } finally {
    clearTimeout(timer);
  }
}
