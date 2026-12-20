import { createFileRoute, Link } from "@tanstack/react-router";
import { InstallHint, ShareVela } from "@/components/vela/growth";
import { LegalLinks } from "@/components/vela/legal";
import {
  blogPostJsonLd,
  formatBlogDate,
  getBlogPost,
  relatedBlogPosts,
} from "@/lib/vela/blog-posts";
import { OG_IMAGE, SEO_PAGES, SITE_URL, seoHead } from "@/lib/vela/growth";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) {
      return {
        meta: [
          { title: "Artikel nicht gefunden – Vela" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return seoHead(
      {
        path: `/blog/${post.slug}`,
        title: `${post.title} – Vela`,
        description: post.description,
      },
      {
        ogType: "article",
        publishedTime: post.publishedAt,
        jsonLd: blogPostJsonLd(post, SITE_URL, OG_IMAGE),
      },
    );
  },
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const { slug } = Route.useParams();
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <main className="py-safe-page mx-auto min-h-dvh w-full max-w-2xl bg-bg px-6 text-paper">
        <Link to="/blog" className="text-sm text-muted underline-offset-4 hover:underline">
          ← Alle Artikel im Vela Blog
        </Link>
        <p className="mt-8 text-xs uppercase tracking-[0.2em] text-ember">404</p>
        <h1 className="mt-2 font-display text-4xl leading-tight">Artikel nicht gefunden</h1>
        <p className="mt-4 text-base leading-relaxed text-paper/85">
          Diesen Beitrag gibt es leider nicht oder die Adresse hat sich geändert. Im Vela Blog findest du alle aktuellen
          Artikel.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/blog" className="inline-grid h-11 place-items-center rounded-full bg-ember px-5 text-sm text-ink">
            Zur Blog-Übersicht
          </Link>
          <Link
            to="/"
            className="inline-grid h-11 place-items-center rounded-full border border-line px-5 text-sm text-paper"
          >
            Zu Vela
          </Link>
        </div>
        <LegalLinks className="mt-12" />
      </main>
    );
  }

  const relatedPosts = relatedBlogPosts(post.slug, 2);
  const relatedSeo = SEO_PAGES.filter((page) => post.relatedSeoPaths.includes(page.path));

  return (
    <main className="py-safe-page mx-auto min-h-dvh w-full max-w-2xl bg-bg px-6 text-paper">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <Link to="/" className="underline-offset-4 hover:underline">
          Vela
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/blog" className="underline-offset-4 hover:underline">
          Blog
        </Link>
      </nav>

      <article className="mt-8">
        <header>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span className="uppercase tracking-[0.2em] text-ember">{post.kicker}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} Min. Lesezeit</span>
          </div>
          <h1 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{post.title}</h1>
        </header>

        <div className="mt-8 grid gap-5 text-base leading-relaxed text-paper/90">
          {post.intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 grid gap-8 text-base leading-relaxed text-paper/90">
          {post.sections.map((section) => (
            <section key={section.heading} className="grid gap-3">
              <h2 className="font-display text-2xl leading-snug text-paper">{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-1 grid list-disc gap-2 pl-5 text-paper/85">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside
          aria-label="Kurz mitgenommen"
          className="mt-10 rounded-3xl border border-line bg-surface p-5"
        >
          <h2 className="font-display text-xl text-paper">Kurz mitgenommen</h2>
          <ul className="mt-3 grid list-disc gap-2 pl-5 text-sm leading-relaxed text-paper/85">
            {post.takeaways.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </article>

      <section className="mt-10 rounded-3xl border border-line bg-surface p-5" aria-label="Vela ausprobieren">
        <h2 className="font-display text-2xl text-paper">Vela direkt im Browser ausprobieren</h2>
        <p className="mt-2 text-sm leading-relaxed text-paper/85">
          Erst schreiben, dann sehen: Das Foto bleibt verschleiert, bis ihr beide je 3 echte Nachrichten geschrieben habt.
          Ohne KI, Open Source, aus Salzburg.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/" className="inline-grid h-11 place-items-center rounded-full bg-ember px-5 text-sm text-ink">
            Vela öffnen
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

      {relatedPosts.length > 0 && (
        <section aria-label="Weitere Artikel" className="mt-10">
          <h2 className="font-display text-xl text-paper">Weiterlesen im Blog</h2>
          <div className="mt-3 grid gap-3">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                to="/blog/$slug"
                params={{ slug: related.slug }}
                className="block rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-ember/50"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-ember">{related.kicker}</p>
                <p className="mt-1 font-display text-lg text-paper">{related.title}</p>
              </Link>
            ))}
          </div>
          <Link to="/blog" className="mt-4 inline-block text-sm text-muted underline-offset-4 hover:underline">
            ← Alle Artikel ansehen
          </Link>
        </section>
      )}

      {relatedSeo.length > 0 && (
        <nav aria-label="Passende Themen zu Vela" className="mt-8 grid gap-2 text-sm">
          {relatedSeo.map((page) => (
            <a key={page.path} href={page.path} className="text-muted underline-offset-4 hover:underline">
              {page.title.replace(" – Vela", "")} →
            </a>
          ))}
        </nav>
      )}

      <LegalLinks className="mt-10" />
    </main>
  );
}
