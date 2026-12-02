import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BackToTop from "@/components/BackToTop";
import Contact from "@/components/home/Contact";
import HomeShell from "@/components/home/HomeShell";
import SiteHeader from "@/components/home/SiteHeader";
import PostList, { PostGrid } from "@/components/blog/PostList";
import { getAllTags, getPosts } from "@/data/blog";
import { siteUrl } from "@/data/site";
import { htmlLang, isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { absoluteUrl, blogPath, homePath, postPath } from "@/i18n/paths";
import { JsonLd, breadcrumbJsonLd, personNode } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    title: `${t.meta.blog.title} | ${t.meta.titleSuffix}`,
    description: t.meta.blog.description,
    paths: { en: blogPath("en"), fi: blogPath("fi") },
    siteName: t.site.name,
  });
}

export default async function BlogIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = getDictionary(locale);
  const other: Locale = locale === "en" ? "fi" : "en";
  const posts = getPosts(locale);
  const tags = getAllTags(locale);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Blog",
              name: t.meta.jsonLd.blogName,
              description: t.meta.blog.description,
              inLanguage: htmlLang[locale],
              url: absoluteUrl(siteUrl, blogPath(locale)),
              author: { "@id": `${siteUrl}/#person` },
              blogPost: posts.map((post) => ({
                "@type": "BlogPosting",
                headline: post.title,
                url: absoluteUrl(siteUrl, postPath(locale, post.slug)),
                datePublished: post.date,
              })),
            },
            personNode(locale, t),
            breadcrumbJsonLd([
              { name: t.site.name, path: homePath(locale) },
              { name: t.blog.eyebrow, path: blogPath(locale) },
            ]),
          ],
        }}
      />
      <HomeShell page="blog">
        <SiteHeader locale={locale} copy={{ header: t.header, common: t.common }} switchHref={blogPath(other)} current="blog" />
        <main id="main" tabIndex={-1} className="flex flex-col gap-[clamp(48px,5vw,64px)] outline-none">
          <section aria-labelledby="blog-title" className="flex flex-col gap-6 pt-[clamp(24px,4vw,56px)]">
            <h1 id="blog-title" className="m-0 font-display text-[44px] leading-[48px] font-bold tracking-[-0.03em] text-ink lg:text-[clamp(52px,5vw,72px)] lg:leading-none">
              {t.blog.heading[0]}
              {t.blog.heading[1]}
            </h1>
            <p className="m-0 max-w-[760px] text-[18px] leading-[29px] text-body">{t.blog.intro}</p>
          </section>
          <section aria-label={t.blog.postsLabel}>
            {/* `PostList` reads the `?tag=` filter from the URL
                (`useSearchParams`), which bails the page out of static
                rendering below the nearest Suspense boundary; the fallback
                is the unfiltered list, so the page never renders empty. */}
            <Suspense fallback={<PostGrid posts={posts} locale={locale} copy={t.blog} variant="home" />}>
              <PostList posts={posts} tags={tags} locale={locale} copy={t.blog} variant="home" />
            </Suspense>
          </section>
          <Contact copy={t.contactHome} name={t.site.name} role={t.header.role} />
        </main>
      </HomeShell>
      <BackToTop label={t.common.backToTop} />
    </>
  );
}
