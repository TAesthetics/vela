import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  BLOG_INDEX_META,
  BLOG_POSTS,
  blogIndexJsonLd,
  blogPostJsonLd,
  formatBlogDate,
  getBlogPost,
  relatedBlogPosts,
  wordCountOfPost,
} from "./blog-posts.ts";
import { OG_IMAGE, SEO_PAGES, SITEMAP_PATHS, SITE_URL, buildSitemap, seoHead } from "./growth.ts";

describe("blog posts data integrity", () => {
  it("has 25 unique, valid slugs and non-empty metadata and sections", () => {
    assert.equal(BLOG_POSTS.length, 25);
    const slugs = new Set<string>();
    const validSeoPaths = new Set(SEO_PAGES.map((p) => p.path));

    for (const post of BLOG_POSTS) {
      assert.match(post.slug, /^[a-z0-9-]+$/);
      assert.equal(slugs.has(post.slug), false, `duplicate slug ${post.slug}`);
      slugs.add(post.slug);

      assert.ok(post.title.length >= 20, post.slug);
      assert.ok(post.description.length > 0 && post.description.length <= 170, post.slug);
      assert.ok(post.kicker.length > 0, post.slug);
      assert.match(post.publishedAt, /^\d{4}-\d{2}-\d{2}$/, post.slug);
      assert.ok(post.readingMinutes >= 3, post.slug);
      assert.ok(post.summary.length >= 40, post.slug);
      assert.ok(post.intro.length >= 2, post.slug);
      assert.ok(post.sections.length >= 3, post.slug);
      assert.ok(post.takeaways.length >= 3, post.slug);

      for (const section of post.sections) {
        assert.ok(section.heading.length > 0, post.slug);
        assert.ok(section.paragraphs.length > 0, post.slug);
      }

      for (const seoPath of post.relatedSeoPaths) {
        assert.ok(validSeoPaths.has(seoPath), `unknown related SEO path ${seoPath}`);
      }

      const words = wordCountOfPost(post);
      assert.ok(words >= 480 && words <= 900, `${post.slug} has ${words} words`);
    }
  });

  it("respects Vela content guardrails (no paid tiers, store claims, or fake numbers)", () => {
    for (const post of BLOG_POSTS) {
      const fullText = [
        post.title,
        post.description,
        post.summary,
        ...post.intro,
        ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]),
        ...post.takeaways,
      ].join(" ");
      assert.doesNotMatch(fullText, /Google Play|APK|Vela\+|Premium-Abo|kostenpflichtig/i, post.slug);
    }
  });

  it("resolves posts by slug, formats German dates, and returns related posts", () => {
    assert.equal(formatBlogDate("2026-12-20"), "20. Dezember 2026");
    const first = getBlogPost("slow-dating-statt-swipen");
    assert.ok(first);
    assert.equal(getBlogPost("gibts-nicht"), undefined);
    const related = relatedBlogPosts(first.slug, 2);
    assert.equal(related.length, 2);
    assert.ok(related.every((p) => p.slug !== first.slug));
  });
});

describe("blog SEO, JSON-LD, sitemap & public access", () => {
  it("builds Article JSON-LD and article OG metadata for each post", () => {
    const indexHead = seoHead(BLOG_INDEX_META, { jsonLd: blogIndexJsonLd(SITE_URL, OG_IMAGE) });
    assert.equal(indexHead.links[0].href, `${SITE_URL}/blog`);
    assert.ok(indexHead.scripts && indexHead.scripts[0].type === "application/ld+json");

    for (const post of BLOG_POSTS) {
      const jsonLd = blogPostJsonLd(post, SITE_URL, OG_IMAGE);
      assert.equal(jsonLd["@type"], "Article");
      const head = seoHead(
        { path: `/blog/${post.slug}`, title: `${post.title} – Vela`, description: post.description },
        { ogType: "article", publishedTime: post.publishedAt, jsonLd },
      );
      assert.equal(head.links[0].href, `${SITE_URL}/blog/${post.slug}`);
      const ogType = head.meta.find((m) => m.property === "og:type");
      assert.equal(ogType?.content, "article");
      assert.ok(head.scripts && head.scripts[0].children.includes('"@type":"Article"'));
    }
  });

  it("includes /blog and every blog post slug in SITEMAP_PATHS and public/sitemap.xml", () => {
    assert.ok(SITEMAP_PATHS.includes("/blog"));
    const xml = readFileSync(new URL("../../../public/sitemap.xml", import.meta.url), "utf8");
    assert.equal(xml, buildSitemap());
    assert.ok(xml.includes(`<loc>${SITE_URL}/blog</loc>`));
    for (const post of BLOG_POSTS) {
      assert.ok(SITEMAP_PATHS.includes(`/blog/${post.slug}`));
      assert.ok(xml.includes(`<loc>${SITE_URL}/blog/${post.slug}</loc>`));
    }
  });

  it("blog routes do not gate on auth or redirect to /login", () => {
    const indexSrc = readFileSync(new URL("../../routes/blog/index.tsx", import.meta.url), "utf8");
    const slugSrc = readFileSync(new URL("../../routes/blog/$slug.tsx", import.meta.url), "utf8");
    for (const src of [indexSrc, slugSrc]) {
      assert.doesNotMatch(src, /beforeLoad|redirect\(|requireSession|useCurrentUser/);
    }
  });
});
