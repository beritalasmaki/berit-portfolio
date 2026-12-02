"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { BlogPost } from "@/data/blog";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import PostCard from "./PostCard";

/**
 * The blog index: a row of topic filters and the matching posts. The chosen
 * topic lives in the URL (`?tag=`), so a filtered list can be shared and the
 * back button undoes a filter.
 */
export default function PostList({
  posts,
  tags,
  locale,
  copy,
  variant = "glass",
}: {
  posts: BlogPost[];
  tags: string[];
  locale: Locale;
  copy: Dictionary["blog"];
  variant?: "glass" | "home";
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const requested = params.get("tag");
  const active = requested && tags.includes(requested) ? requested : null;
  const shown = active ? posts.filter((post) => post.tags.includes(active)) : posts;

  function choose(tag: string | null) {
    router.replace(tag ? `${pathname}?tag=${encodeURIComponent(tag)}` : pathname, { scroll: false });
  }

  const pill = (pressed: boolean) =>
    variant === "home"
      ? `inline-flex min-h-11 items-center rounded-pill border-[1.5px] px-4 font-display text-[11px] font-bold uppercase tracking-[0.08em] whitespace-nowrap transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
          pressed ? "border-ink bg-ink text-white" : "border-rule-strong bg-white text-ink hover:border-ink"
        }`
      : `inline-flex items-center font-mono-label text-mono-label-em font-medium uppercase rounded-pill h-11 px-4 whitespace-nowrap transition-colors duration-200 ease-linear ${
      pressed ? "glass-button-ink text-white" : "glass-button text-body hover:text-ink focus-visible:text-ink"
    }`;

  return (
    <div className="flex flex-col gap-8">
      {tags.length > 0 && (
        <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={active === null} onClick={() => choose(null)} data-sound="pop" className={pill(active === null)}>
            {copy.allPosts}
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={active === tag}
              onClick={() => choose(active === tag ? null : tag)}
              data-sound="pop"
              className={pill(active === tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {active
          ? fmt(copy.countTopic, { count: shown.length, topic: active })
          : fmt(copy.countAll, { count: shown.length })}
      </p>

      <PostGrid posts={shown} locale={locale} copy={copy} variant={variant} />
    </div>
  );
}

/** The cards alone, without the filter — also the server-rendered stand-in
 * while the filter (which reads the URL) loads. */
export function PostGrid({
  posts,
  locale,
  copy,
  variant = "glass",
}: {
  posts: BlogPost[];
  locale: Locale;
  copy: Dictionary["blog"];
  variant?: "glass" | "home";
}) {
  return posts.length > 0 ? (
    <div className={`grid grid-cols-1 items-stretch md:grid-cols-2 ${variant === "home" ? "gap-4 lg:gap-6" : "gap-grid-gap"}`}>
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} locale={locale} copy={copy} variant={variant} />
      ))}
    </div>
  ) : (
    <p className="m-0 text-body-lg text-body">{copy.noPosts}</p>
  );
}
