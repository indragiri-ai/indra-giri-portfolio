import { posts } from "@/lib/blog";
import { profile } from "@/lib/data";
import { absUrl, absAsset, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Escape text for XML. */
function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * /feed.xml: RSS 2.0 feed of the blog, generated from lib/blog.ts so it can
 * never drift from the site. Linked from <head> in layout.tsx.
 */
export function GET() {
  const items = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => {
      const url = absUrl(`/blog/${p.slug}`);
      return [
        "    <item>",
        `      <title>${esc(p.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate>`,
        `      <category>${esc(p.category)}</category>`,
        `      <description>${esc(p.excerpt)}</description>`,
        `      <enclosure url="${absAsset(`/og/${p.slug}.png`)}" type="image/png" length="0" />`,
        "    </item>",
      ].join("\n");
    });

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${esc(profile.name)}: AI in education and AI in Nepal</title>`,
    `    <link>${absUrl("/blog")}</link>`,
    `    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />`,
    "    <description>Articles on AI in education, AI training for teachers and AI policy in Nepal.</description>",
    "    <language>en</language>",
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
