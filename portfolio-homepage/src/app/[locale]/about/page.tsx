import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackToTop from "@/components/BackToTop";
import { AboutIntro, HowIThink, Education, Experience, Skills, WorkingWithMe } from "@/components/about/AboutSections";
import PartnersSection from "@/components/PartnersSection";
import Contact from "@/components/home/Contact";
import SectionDivider from "@/components/home/SectionDivider";
import { getPosts } from "@/data/blog";
import HomeShell from "@/components/home/HomeShell";
import SiteHeader from "@/components/home/SiteHeader";
import { siteUrl } from "@/data/site";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { aboutPath, absoluteUrl, homePath } from "@/i18n/paths";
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
    title: t.aboutPage.meta.title,
    description: t.aboutPage.meta.description,
    paths: { en: aboutPath("en"), fi: aboutPath("fi") },
    siteName: t.site.name,
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = getDictionary(locale);
  const other: Locale = locale === "en" ? "fi" : "en";
  const url = absoluteUrl(siteUrl, aboutPath(locale));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "ProfilePage", url, name: t.aboutPage.meta.title, mainEntity: personNode(locale, t) },
            breadcrumbJsonLd([
              { name: t.header.home, path: homePath(locale) },
              { name: t.aboutPage.title, path: aboutPath(locale) },
            ]),
          ],
        }}
      />
      <HomeShell page="about">
        <SiteHeader locale={locale} copy={{ header: t.header, common: t.common }} switchHref={aboutPath(other)} current="about" />
        <main id="main" tabIndex={-1} className="flex flex-col gap-[clamp(72px,6.67vw,96px)] outline-none">
          <AboutIntro copy={t.aboutPage} />
          <Experience copy={t.aboutPage.experience} />
          <Education copy={t.aboutPage.education} />
          <Skills copy={t.aboutPage.skills} />
          <WorkingWithMe copy={t.aboutPage.working} />
          <div className="flex flex-col gap-6 lg:gap-10">
            <SectionDivider />
            <PartnersSection copy={t.partners} />
          </div>
          <HowIThink copy={t.aboutPage.think} posts={getPosts(locale).slice(0, 2)} locale={locale} />
          <Contact copy={t.contactHome} name={t.site.name} role={t.header.role} />
        </main>
      </HomeShell>
      <BackToTop label={t.common.backToTop} />
    </>
  );
}
