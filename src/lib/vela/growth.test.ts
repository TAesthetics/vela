import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  SEO_PAGES, SITEMAP_PATHS, SITE_URL, buildSitemap, installMode, inviteMessage, isIosDevice, seoHead, shareData,
  whatsappShareUrl,
} from "./growth.ts";

describe("invite", () => {
  it("builds the message with the link and no paid or store claims", () => {
    const text = inviteMessage();
    assert.ok(text.endsWith(SITE_URL));
    assert.match(text, /3 echte Nachrichten/);
    assert.doesNotMatch(text, /App Store|Google Play|APK|Vela\+/i);
  });
  it("encodes the WhatsApp link", () => {
    const url = whatsappShareUrl();
    assert.ok(url.startsWith("https://wa.me/?text="));
    assert.equal(decodeURIComponent(url.slice("https://wa.me/?text=".length)), inviteMessage());
  });
  it("gives the Web Share API title, text and url", () => {
    assert.deepEqual(Object.keys(shareData()), ["title", "text", "url"]);
    assert.equal(shareData().url, SITE_URL);
  });
});

describe("install", () => {
  it("detects iOS incl. iPadOS", () => {
    assert.equal(isIosDevice("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)"), true);
    assert.equal(isIosDevice("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", 5), true);
    assert.equal(isIosDevice("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", 0), false);
    assert.equal(isIosDevice("Mozilla/5.0 (Linux; Android 15) Chrome/131"), false);
  });
  it("never nags once installed, native or dismissed", () => {
    const base = { standalone: false, native: false, dismissed: false, hasPrompt: true, ios: false };
    assert.equal(installMode(base), "prompt");
    assert.equal(installMode({ ...base, standalone: true }), "hidden");
    assert.equal(installMode({ ...base, native: true }), "hidden");
    assert.equal(installMode({ ...base, dismissed: true }), "hidden");
    assert.equal(installMode({ ...base, hasPrompt: false, ios: true }), "ios");
    assert.equal(installMode({ ...base, hasPrompt: false }), "hidden");
  });
});

describe("seo", () => {
  it("has canonical, OG and Twitter tags per page", () => {
    for (const page of SEO_PAGES) {
      const head = seoHead(page);
      assert.equal(head.links[0].href, SITE_URL + page.path);
      const og = head.meta.find((m) => "property" in m && m.property === "og:url");
      assert.equal(og && "content" in og ? og.content : "", SITE_URL + page.path);
      assert.ok(head.meta.some((m) => "name" in m && m.name === "twitter:card"));
      assert.ok(page.description.length <= 170, page.path);
    }
  });
  it("sitemap lists home, info and legal pages, matching public/sitemap.xml", () => {
    const xml = buildSitemap();
    for (const p of ["/", "/dating-ohne-ki", "/slow-dating-salzburg", "/open-source-dating-app", "/datenschutz", "/agb", "/impressum"]) {
      assert.ok(SITEMAP_PATHS.includes(p));
    }
    assert.equal(readFileSync(new URL("../../../public/sitemap.xml", import.meta.url), "utf8"), xml);
  });
  it("manifest is installable", () => {
    const m = JSON.parse(readFileSync(new URL("../../../public/manifest.webmanifest", import.meta.url), "utf8"));
    assert.equal(m.name, "Vela");
    assert.equal(m.start_url, "/");
    assert.equal(m.display, "standalone");
    assert.ok(m.icons.some((i: { sizes: string }) => i.sizes === "512x512"));
    assert.ok(m.icons.some((i: { sizes: string }) => i.sizes === "192x192"));
  });
});
