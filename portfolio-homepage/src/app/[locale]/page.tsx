import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackToTop from "@/components/BackToTop";
import CaseStudyCards from "@/components/CaseStudyCards";
import PartnersSection from "@/components/PartnersSection";
import Reveal from "@/components/Reveal";
import Approach from "@/components/home/Approach";
import Contact from "@/components/home/Contact";
import Organizations from "@/components/home/Organizations";
import Hero from "@/components/home/Hero";
import HomeShell from "@/components/home/HomeShell";
import Services from "@/components/home/Services";
import SiteHeader from "@/components/home/SiteHeader";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { homePath } from "@/i18n/paths";
import { JsonLd, homeJsonLd } from "@/lib/jsonld";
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
    title: t.meta.home.title,
    description: t.meta.home.description,
    paths: { en: homePath("en"), fi: homePath("fi") },
    siteName: t.site.name,
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = getDictionary(locale);
  const other: Locale = locale === "en" ? "fi" : "en";

  return (
    <>
      <JsonLd data={homeJsonLd(locale, t, other)} />
      <div id="home-content">
        <HomeShell>
          <SiteHeader locale={locale} copy={{ header: t.header, common: t.common }} switchHref={homePath(other)} current="home" />
          <main id="main" tabIndex={-1} className="flex flex-col gap-[clamp(72px,6.67vw,96px)] outline-none">
            <div className="flex flex-col gap-10">
              <Hero copy={t.hero} />
              <Services copy={t.hero} />
            </div>
            <div className="flex flex-col gap-[clamp(72px,6.67vw,96px)]">
              <Reveal>
                <CaseStudyCards locale={locale} copy={t.caseStudies} />
              </Reveal>
              <Reveal>
                <Organizations copy={t.clients} />
              </Reveal>
              <Reveal>
                <Approach copy={t.approach} />
              </Reveal>
              <Reveal>
                <PartnersSection copy={t.partners} />
              </Reveal>
              <Reveal>
                <Contact copy={t.contactHome} name={t.site.name} role={t.header.role} />
              </Reveal>
            </div>
          </main>
        </HomeShell>
        <BackToTop label={t.common.backToTop} />
      </div>
    </>
  );
}
