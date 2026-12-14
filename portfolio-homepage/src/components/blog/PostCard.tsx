import Link from "next/link";
import type { BlogPost } from "@/data/blog";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { postPath } from "@/i18n/paths";
import PostMeta from "./PostMeta";
import { TagList } from "./TagPill";

/** A post as a glass card, in the "Other case studies" card style. */
export default function PostCard({
  post,
  locale,
  copy,
  headingLevel = "h2",
  variant = "glass",
}: {
  post: BlogPost;
  locale: Locale;
  copy: Dictionary["blog"];
  headingLevel?: "h2" | "h3";
  /** `home` is the card of the redesigned pages: white, 32 px corners, peach tags. */
  variant?: "glass" | "home";
}) {
  const Heading = headingLevel;
  if (variant === "home") {
    return (
      <article className="flex rounded-[32px] border border-rule-strong bg-white/90 transition-colors focus-within:border-ink hover:border-ink">
        <Link
          href={postPath(locale, post.slug)}
          className="group flex flex-1 flex-col gap-4 rounded-[32px] p-6 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:p-7"
        >
          {post.series && (
            <span className="self-start font-display text-[11px] leading-[14px] font-bold tracking-[0.08em] text-accent-dark uppercase">
              {post.series.name} · {fmt(copy.seriesPart, { part: post.series.part })}
            </span>
          )}
          <Heading className="m-0 font-display text-[22px] leading-[28px] font-bold text-ink lg:text-[26px] lg:leading-[32px]">{post.title}</Heading>
          <PostMeta post={post} locale={locale} copy={copy} />
          <p className="m-0 text-[15px] leading-6 text-body">{post.excerpt}</p>
          <ul aria-label={copy.topics} className="m-0 flex list-none flex-wrap gap-2 p-0">
            {post.tags.map((tag) => (
              <li key={tag} className="rounded-pill bg-[#fff1e0] px-3 py-1 font-display text-[10px] leading-[14px] font-bold tracking-[0.08em] text-accent-dark uppercase">
                {tag}
              </li>
            ))}
          </ul>
          <span className="mt-auto self-start border-b-2 border-accent pb-1.5 font-display text-[14px] font-bold text-ink transition-colors group-hover:border-accent-dark group-focus-visible:border-accent-dark">
            {copy.readPost}
            <span aria-hidden="true"> →</span>
          </span>
        </Link>
      </article>
    );
  }
  return (
    <article data-ripple className="flex flex-col glass rounded-card overflow-hidden">
      <Link
        href={postPath(locale, post.slug)}
        data-sound="open"
        className="flex flex-1 flex-col gap-4 p-card-pad group rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-[-2px]"
      >
        {post.series && (
          <span className="self-start font-mono-label text-mono-label-em uppercase text-accent-dark">
            {post.series.name} · {fmt(copy.seriesPart, { part: post.series.part })}
          </span>
        )}
        <Heading className="m-0 text-card-h3 text-ink group-hover:underline group-focus-visible:underline decoration-accent underline-offset-4">
          {post.title}
        </Heading>
        <PostMeta post={post} locale={locale} copy={copy} />
        <p className="m-0 text-body-sm text-body">{post.excerpt}</p>
        <TagList tags={post.tags} label={copy.topics} />
        <span className="mt-auto text-nav font-semibold text-ink border-b border-accent pb-2 self-start whitespace-nowrap transition-[border-color] duration-200 ease-linear group-hover:border-accent-dark group-focus-visible:border-accent-dark">
          {copy.readPost}
          <span aria-hidden="true"> →</span>
        </span>
      </Link>
    </article>
  );
}
