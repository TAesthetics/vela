/** Free growth helpers (install, share, SEO). No tracking, no backend, pure functions. */
import { BLOG_POSTS } from "./blog-posts.ts";

export const SITE_URL = "https://veladating.vercel.app";
export const OG_IMAGE = `${SITE_URL}/og.jpg`;
export const INSTALL_DISMISS_KEY = "vela:install-dismissed";

export const INVITE_TEXT =
  "Ich hab Vela entdeckt: Dating, bei dem man erst schreibt und dann sieht. Das Foto bleibt verschleiert, bis beide je 3 echte Nachrichten geschrieben haben. Ohne KI, Open Source, aus Salzburg.";

export const STORY_TEXT = `Erst kennenlernen, dann sehen. ✨ Vela – Dating ohne KI, aus Salzburg. ${SITE_URL}`;

export function inviteMessage(url: string = SITE_URL): string {
  return `${INVITE_TEXT} ${url}`;
}

export function whatsappShareUrl(url: string = SITE_URL): string {
  return `https://wa.me/?text=${encodeURIComponent(inviteMessage(url))}`;
}

export function shareData(url: string = SITE_URL): { title: string; text: string; url: string } {
  return { title: "Vela", text: INVITE_TEXT, url };
}

/** iPhone/iPad Safari (incl. iPadOS that reports as Mac with touch). */
export function isIosDevice(userAgent: string, maxTouchPoints = 0): boolean {
  if (/iPad|iPhone|iPod/.test(userAgent)) return true;
  return /Macintosh/.test(userAgent) && maxTouchPoints > 1;
}

export type InstallMode = "hidden" | "prompt" | "ios";

export function installMode(input: {
  standalone: boolean;
  native: boolean;
  dismissed: boolean;
  hasPrompt: boolean;
  ios: boolean;
}): InstallMode {
  if (input.standalone || input.native || input.dismissed) return "hidden";
  if (input.hasPrompt) return "prompt";
  if (input.ios) return "ios";
  return "hidden";
}

export type SeoPage = { path: string; title: string; description: string };

export const SEO_PAGES: SeoPage[] = [
  {
    path: "/dating-ohne-ki",
    title: "Dating-App ohne KI: Erst schreiben, dann sehen – Vela",
    description:
      "Vela ist eine Dating-App ohne KI und ohne Algorithmus-Tricks: Das Foto bleibt verschleiert, bis ihr beide je 3 echte Nachrichten geschrieben habt.",
  },
  {
    path: "/slow-dating-salzburg",
    title: "Slow Dating aus Salzburg & Österreich – Vela",
    description:
      "Slow Dating aus Salzburg: Mit Vela lernst du Menschen in Österreich zuerst über ihre Worte kennen. Kostenlos nutzbar im Browser, ohne KI.",
  },
  {
    path: "/open-source-dating-app",
    title: "Open-Source-Dating-App mit Datenschutz zuerst – Vela",
    description:
      "Vela ist eine Open-Source-Dating-App (MIT-Lizenz) aus Österreich: ohne Tracker, ohne Werbe-Cookies, Quellcode offen auf GitHub.",
  },
];

export const SITEMAP_PATHS = [
  "/",
  ...SEO_PAGES.map((page) => page.path),
  "/blog",
  ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
  "/datenschutz",
  "/agb",
  "/impressum",
];

export function absoluteUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function buildSitemap(paths: string[] = SITEMAP_PATHS): string {
  const urls = paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export type SeoHeadOptions = {
  ogType?: "website" | "article";
  publishedTime?: string;
  jsonLd?: Record<string, unknown>;
};

/** TanStack head() for a public page: title, description, canonical, Open Graph, Twitter, optional JSON-LD. */
export function seoHead(page: SeoPage, options: SeoHeadOptions = {}) {
  const url = absoluteUrl(page.path);
  const ogType = options.ogType ?? "website";
  const meta: Array<Record<string, string>> = [
    { title: page.title },
    { name: "description", content: page.description },
    { property: "og:type", content: ogType },
    { property: "og:site_name", content: "Vela" },
    { property: "og:locale", content: "de_AT" },
    { property: "og:title", content: page.title },
    { property: "og:description", content: page.description },
    { property: "og:url", content: url },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: page.title },
    { name: "twitter:description", content: page.description },
    { name: "twitter:image", content: OG_IMAGE },
  ];
  if (options.publishedTime) {
    meta.push({ property: "article:published_time", content: options.publishedTime });
  }
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    ...(options.jsonLd
      ? {
          scripts: [
            {
              type: "application/ld+json",
              children: JSON.stringify(options.jsonLd),
            },
          ],
        }
      : {}),
  };
}

export function seoPage(path: string): SeoPage {
  const page = SEO_PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`unknown SEO page ${path}`);
  return page;
}
