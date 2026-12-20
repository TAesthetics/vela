// Vela service worker: makes the web app installable and offers an offline page.
// It never caches API, auth or admin responses and never stores user data:
// navigations go to the network first; only static build assets and icons are cached.
const CACHE = "vela-static-v1";
const OFFLINE = "<!doctype html><html lang=de><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>Vela – offline</title><body style='margin:0;min-height:100vh;display:grid;place-items:center;background:#12100E;color:#F3EEE6;font-family:Georgia,serif;text-align:center;padding:24px'><div><h1>Vela</h1><p>Du bist gerade offline. Sobald du wieder Netz hast, geht's weiter.</p></div>";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/^\/(api|auth|admin|_serverFn|passwort-neu)/.test(url.pathname)) return;
  if (req.mode === "navigate") {
    event.respondWith(fetch(req).catch(() => new Response(OFFLINE, { headers: { "Content-Type": "text/html; charset=utf-8" } })));
    return;
  }
  if (url.pathname.startsWith("/assets/") || /^\/icon-\d+\.png$/.test(url.pathname)) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      }),
    );
  }
});
