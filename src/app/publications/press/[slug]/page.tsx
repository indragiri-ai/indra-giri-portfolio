import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowLeft, IconNews } from "@tabler/icons-react";
import { profile, mediaArticles } from "@/lib/data";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { PERSON_ID } from "@/lib/jsonld";
import { absUrl } from "@/lib/site";

/** First sentences of the article, cut at a word near 155 characters, for the meta description. */
function summary(body: string[]): string {
  const text = body.join(" ").replace(/\s+/g, " ").trim();
  if (text.length <= 155) return text;
  return `${text.slice(0, 152).replace(/\s+\S*$/, "")}...`;
}

/** "13 January 2026" to "2026-01-13", or undefined if the date does not parse. */
function isoDate(d: string): string | undefined {
  const t = Date.parse(`${d} UTC`);
  return Number.isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10);
}

export function generateStaticParams() {
  return mediaArticles.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = mediaArticles.find((m) => m.slug === slug);
  if (!article) return { title: `Publications | ${profile.name}` };
  const url = absUrl(`/publications/press/${article.slug}`);
  const description = summary(article.body);
  return {
    title: `${article.title} | ${profile.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description,
      publishedTime: isoDate(article.date),
      authors: [profile.name],
    },
  };
}

export default async function PressArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = mediaArticles.find((m) => m.slug === slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: summary(article.body),
    inLanguage: article.lang ?? "en",
    datePublished: isoDate(article.date),
    author: { "@id": PERSON_ID },
    publisher: { "@type": "Organization", name: article.venue },
    mainEntityOfPage: absUrl(`/publications/press/${article.slug}`),
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <BreadcrumbJsonLd
        trail={[
          { name: "Publications", path: "/publications" },
          { name: article.title, path: `/publications/press/${article.slug}` },
        ]}
      />
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-28 pt-36 sm:px-10 lg:pt-44">
        <Link
          href="/publications"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-text"
        >
          <IconArrowLeft size={14} /> All publications
        </Link>

        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            <span className="inline-flex items-center gap-2 text-accent-text">
              <IconNews size={13} /> {article.venue}
            </span>
            <span>·</span>
            <span>{article.meta}</span>
          </div>
          <h1
            lang={article.lang}
            className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-fg sm:text-5xl"
          >
            {article.title}
          </h1>
        </header>

        <article lang={article.lang} className="article-body mt-12">
          {article.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>

        <p className="mt-12 border-t border-line/10 pt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted">
          Published in {article.venue}, {article.place} · {article.date}
        </p>

        <div className="mt-14">
          <Link href="/publications" className="btn-ghost">
            Back to publications
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
