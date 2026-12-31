import {
  IconBrandFacebook,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";

/**
 * Share links for a blog post. Plain links to each network's own share page,
 * so they work in the static export without JavaScript or third-party scripts.
 * The network reads the title and image from the post's Open Graph tags.
 */
export default function ShareButtons({
  url,
  title,
  label = "Share this article",
  className = "",
}: {
  url: string;
  title: string;
  label?: string;
  className?: string;
}) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      Icon: IconBrandLinkedin,
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      Icon: IconBrandFacebook,
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`,
      Icon: IconBrandX,
    },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{label}</span>
      {links.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${name} (opens in a new tab)`}
          className="inline-flex items-center gap-2 rounded-full border border-line/15 px-4 py-2 text-sm text-fg transition-colors hover:border-accent/50 hover:text-accent-text"
        >
          <Icon size={16} aria-hidden="true" />
          {name}
        </a>
      ))}
    </div>
  );
}
