import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import InlineText from "@/components/blog/InlineText";
import ShareButtons from "@/components/blog/ShareButtons";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { posts, getPost, getRedirectTarget } from "@/lib/blog";
import { profile } from "@/lib/data";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { asset } from "@/lib/utils";
import JsonLd, { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { PERSON_ID } from "@/lib/jsonld";
import { absUrl, absAsset } from "@/lib/site";
import { overviewPostSlugs } from "@/lib/ai-education";

export function generateStaticParams() {
  // Old slugs still get a static page, which only redirects to the new URL.
  return posts.flatMap((p) => [p.slug, ...(p.redirectFrom ?? [])]).map((slug) => ({ slug }));
}

/** Strips InlineText marks for JSON-LD; a link whose label is a site path becomes an absolute URL. */
function plainText(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, (_, label: string) =>
      label.startsWith("/") ? absUrl(label) : label,
    );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    const target = getRedirectTarget(slug);
    if (target) {
      return {
        title: target.seoTitle ?? `${target.title} | ${profile.name}`,
        alternates: { canonical: absUrl(`/blog/${target.slug}`) },
        robots: { index: false, follow: true },
      };
    }
    return { title: `Blog | ${profile.name}` };
  }
  const url = absUrl(`/blog/${post.slug}`);
  // Share card rendered at build time by app/og/[file]/route.tsx.
  const ogImage = absAsset(`/og/${post.slug}.png`);
  return {
    title: post.seoTitle ?? `${post.title} | ${profile.name}`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt,
      locale: "en_US",
      publishedTime: post.date,
      modifiedTime: post.modified ?? post.date,
      authors: [absUrl()],
      tags: post.tags,
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    const target = getRedirectTarget(slug);
    if (!target) notFound();
    // Static hosting has no server redirects, and Next's redirect() in an
    // export only redirects with JavaScript. A meta refresh (hoisted into
    // <head> by React) works for every visitor and crawler.
    const to = `/blog/${target.slug}/`;
    return (
      <main className="mx-auto max-w-3xl px-6 py-40 sm:px-10">
        <meta httpEquiv="refresh" content={`0;url=${asset(to)}`} />
        <p className="text-muted">
          This article has moved to{" "}
          <Link href={to} className="text-accent-text underline">
            {target.title}
          </Link>
          .
        </p>
      </main>
    );
  }

  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const idx = sorted.findIndex((p) => p.slug === post.slug);
  const next = sorted[idx + 1] ?? sorted[0];
  const url = absUrl(`/blog/${post.slug}`);

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    // Cover photo first when it is a raster (Google ignores SVG), then the share card.
    image: [
      ...(/\.(jpe?g|png|webp)$/i.test(post.cover) ? [absAsset(post.cover)] : []),
      absAsset(`/og/${post.slug}.png`),
    ],
    datePublished: post.date,
    dateModified: post.modified ?? post.date,
    inLanguage: "en",
    author: { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: absUrl() },
    publisher: { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: absUrl() },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: post.tags.join(", "),
  };

  // Same text as the visible FAQ below.
  const faqJsonLd = post.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
        })),
      }
    : null;

  return (
    <>
      <JsonLd data={blogPostingJsonLd} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}
      <BreadcrumbJsonLd
        trail={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-28 pt-36 sm:px-10 lg:pt-44">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-text"
        >
          <IconArrowLeft size={14} /> All articles
        </Link>

        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            <span className="text-accent-text">{post.category}</span>
            <span>·</span>
            <time dateTime={post.date}>{post.displayDate}</time>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-fg sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-6 border-l-2 border-accent pl-5 text-lg leading-relaxed text-muted">
            {post.excerpt}
          </p>
          <ShareButtons
            url={absUrl(`/blog/${post.slug}`)}
            title={post.title}
            label="Share"
            className="mt-6"
          />
        </header>

        <figure className="mt-10 overflow-hidden rounded-2xl border border-line/10 bg-surface">
          {/* next/image does not add basePath to src, so asset() still wraps it */}
          <Image
            src={asset(post.cover)}
            alt={post.coverAlt}
            width={1200}
            height={800}
            preload
            className="aspect-[21/10] w-full object-cover"
          />
        </figure>

        {post.summary && (
          <aside className="mt-12 rounded-2xl border border-accent/25 bg-accent/[0.06] p-7 sm:p-8">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
              In short
            </div>
            <p className="mt-3 text-[1.05rem] leading-[1.8] text-fg/90">{post.summary}</p>
          </aside>
        )}

        <article className="article-body mt-12">
          {post.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2>{s.heading}</h2>}
              {s.paragraphs.map((p, j) => (
                <p key={j}>
                  <InlineText text={p} />
                </p>
              ))}
              {s.list && (
                <ol>
                  {s.list.map((item, j) => (
                    <li key={j}>
                      <InlineText text={item} />
                    </li>
                  ))}
                </ol>
              )}
              {s.image && (
                <figure>
                  <Image
                    src={asset(s.image.src)}
                    alt={s.image.alt}
                    width={s.image.width}
                    height={s.image.height}
                    className="w-full object-cover"
                  />
                </figure>
              )}
            </section>
          ))}

          {/* FAQ: same text as the FAQPage JSON-LD above */}
          {post.faq?.length ? (
            <section>
              <h2>Frequently asked questions</h2>
              <div className="space-y-4">
                {post.faq.map((f) => (
                  <div key={f.q} className="panel p-6 sm:p-7">
                    <h3 className="font-display text-xl font-semibold leading-snug text-fg">
                      {f.q}
                    </h3>
                    <p className="!mb-0 mt-3">
                      <InlineText text={f.a} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </article>

        {post.sourceNote && (
          <p className="mt-10 border-t border-line/10 pt-6 text-sm leading-relaxed text-muted">
            <InlineText text={post.sourceNote} />
          </p>
        )}

        <ShareButtons
          url={absUrl(`/blog/${post.slug}`)}
          title={post.title}
          className="mt-10 border-t border-line/10 pt-8"
        />

        {/* link up to the AI in education pillar page */}
        {overviewPostSlugs.includes(post.slug) && (
          <Link
            href="/ai/education"
            className="group mt-12 flex items-center justify-between gap-6 rounded-2xl border border-line/10 bg-surface p-6 transition-colors hover:border-accent/40"
          >
            <div>
              <div className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted">
                AI in education in Nepal
              </div>
              <div className="mt-2 font-display text-lg font-semibold text-fg transition-colors group-hover:text-accent-text">
                Read the overview
              </div>
            </div>
            <IconArrowRight
              size={18}
              className="shrink-0 text-accent-text transition-transform group-hover:translate-x-1"
            />
          </Link>
        )}

        {/* tags */}
        <div className="mt-12 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line/15 px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {/* author */}
        <div className="panel mt-14 flex flex-col gap-5 p-7 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 font-display text-lg font-semibold text-accent-text">
            {profile.initials}
          </div>
          <div className="flex-1">
            <Link
              href="/"
              className="font-display text-lg font-semibold text-fg transition-colors hover:text-accent-text"
            >
              {profile.name}
            </Link>
            <p className="mt-1 text-sm leading-relaxed text-muted [&_a]:text-accent-text [&_a]:underline [&_a]:underline-offset-2">
              {post.authorBio ? <InlineText text={post.authorBio} /> : profile.tagline}
            </p>
          </div>
          <Link href="/#contact" className="btn-ghost whitespace-nowrap !px-6 !py-3">
            Get in touch
          </Link>
        </div>

        {/* next article */}
        {next && next.slug !== post.slug && (
          <Link
            href={`/blog/${next.slug}`}
            className="group mt-8 flex items-center justify-between rounded-2xl border border-line/10 bg-surface p-7 transition-colors hover:border-accent/40"
          >
            <div>
              <div className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted">
                Read next
              </div>
              <div className="mt-2 font-display text-xl font-semibold text-fg transition-colors group-hover:text-accent-text">
                {next.title}
              </div>
            </div>
            <IconArrowRight
              size={20}
              className="shrink-0 text-accent-text transition-transform group-hover:translate-x-1"
            />
          </Link>
        )}
      </main>
      <Footer />
    </>
  );
}
