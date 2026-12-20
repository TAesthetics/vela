import { createFileRoute, Link } from "@tanstack/react-router";
import { InstallHint, ShareVela } from "@/components/vela/growth";
import { LegalLinks } from "@/components/vela/legal";
import { BLOG_INDEX_META, BLOG_POSTS, blogIndexJsonLd, formatBlogDate } from "@/lib/vela/blog-posts";
import { OG_IMAGE, SEO_PAGES, SITE_URL, seoHead } from "@/lib/vela/growth";

export const Route = createFileRoute("/blog/")({
  head: () =>
    seoHead(BLOG_INDEX_META, {
      ogType: "website",
      jsonLd: blogIndexJsonLd(SITE_URL, OG_IMAGE),
    }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  return (
    <main className="py-safe-page mx-auto min-h-dvh w-full max-w-2xl bg-bg px-6 text-paper">
      <Link to="/" className="text-sm text-muted underline-offset-4 hover:underline">
        ← Zu Vela
      </Link>

      <header className="mt-8">
        <p className="text-xs uppercase tracking-[0.2em] text-ember">Vela Blog</p>
        <h1 className="mt-2 font-display text-4xl leading-tight">
          Gedanken zu Slow Dating, Datenschutz &amp; echten Gesprächen
        </h1>
        <p className="mt-4 text-base leading-relaxed text-paper/85">
          Kurze, ehrliche Artikel über bewusstes Kennenlernen ohne KI-Algorithmen, den Foto-Schleier und ruhiges Dating
          in Salzburg und Österreich.
        </p>
      </header>

      <section aria-label="Artikel" className="mt-10 grid gap-4">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="rounded-3xl border border-line bg-surface p-5 transition-colors hover:border-ember/50"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span className="uppercase tracking-[0.16em] text-ember">{post.kicker}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} Min. Lesezeit</span>
            </div>
            <h2 className="mt-2 font-display text-2xl leading-snug text-paper">
              <Link to="/blog/$slug" params={{ slug: post.slug }} className="underline-offset-4 hover:underline">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-paper/80">{post.summary}</p>
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="mt-4 inline-block text-sm text-ember underline-offset-4 hover:underline"
            >
              Artikel lesen →
            </Link>
          </article>
        ))}
      </section>

      <section className="mt-10 rounded-3xl border border-line bg-surface p-5" aria-label="Vela ausprobieren">
        <h2 className="font-display text-2xl text-paper">Erst der Satz, dann das Gesicht</h2>
        <p className="mt-2 text-sm leading-relaxed text-paper/85">
          Vela läuft direkt im Browser – ohne KI, ohne Tracker und ohne App-Store-Zwang. Das Foto bleibt verschleiert,
          bis ihr beide je 3 echte Nachrichten geschrieben habt.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/" className="inline-grid h-11 place-items-center rounded-full bg-ember px-5 text-sm text-ink">
            Vela im Browser öffnen
          </Link>
          <Link
            to="/login"
            className="inline-grid h-11 place-items-center rounded-full border border-line px-5 text-sm text-paper"
          >
            Anmelden
          </Link>
        </div>
      </section>

      <InstallHint className="mt-6" />
      <ShareVela className="mt-6" />

      <nav aria-label="Mehr über Vela" className="mt-10 grid gap-2 text-sm">
        {SEO_PAGES.map((p) => (
          <a key={p.path} href={p.path} className="text-muted underline-offset-4 hover:underline">
            {p.title.replace(" – Vela", "")} →
          </a>
        ))}
      </nav>

      <LegalLinks className="mt-10" />
    </main>
  );
}
