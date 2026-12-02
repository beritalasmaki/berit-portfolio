import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutSection from "@/components/AboutSection";
import BackToTop from "@/components/BackToTop";
import CaseStudyCards from "@/components/CaseStudyCards";
import ClientLogos from "@/components/ClientLogos";
import ContactSection from "@/components/ContactSection";
import PartnersSection from "@/components/PartnersSection";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Hero from "@/components/home/Hero";
import HomeShell from "@/components/home/HomeShell";
import Intro from "@/components/home/Intro";
import IntroScript from "@/components/home/IntroScript";
import Services from "@/components/home/Services";
import SiteHeader from "@/components/home/SiteHeader";
import Stats from "@/components/home/Stats";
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
      {/* Decides before the first paint whether the intro plays (first visit
          of a session, no reduced motion); see IntroScript.tsx. */}
      <IntroScript />
      <JsonLd data={homeJsonLd(locale, t, other)} />
      <Intro copy={t.intro} />
      <div id="home-content">
        <HomeShell>
          <SiteHeader locale={locale} copy={{ header: t.header, common: t.common }} switchHref={homePath(other)} />
          <main id="main" tabIndex={-1} className="flex flex-col gap-[clamp(72px,6.67vw,96px)] outline-none">
            <div className="flex flex-col gap-10">
              <Hero copy={t.hero} />
              <Services copy={t.hero} />
              <Stats copy={t.hero} />
            </div>
            {/* The sections below are still the previous design until phase 2. */}
            <div className="intro-stage" style={{ "--stage-delay": ".8s" } as React.CSSProperties}>
              <Reveal>
                <CaseStudyCards locale={locale} copy={t.caseStudies} />
              </Reveal>
              <Reveal>
                <ClientLogos copy={t.clients} />
              </Reveal>
              <Reveal>
                <AboutSection locale={locale} copy={{ about: t.about, whatIDo: t.whatIDo, process: t.process, aiProcess: t.aiProcess }} />
              </Reveal>
              <Reveal>
                <ContactSection copy={t.contact} />
              </Reveal>
              <Reveal>
                <PartnersSection copy={t.partners} />
              </Reveal>
            </div>
          </main>
        </HomeShell>
        <Footer copy={{ footer: t.footer, site: t.site }} />
        <BackToTop label={t.common.backToTop} />
      </div>
    </>
  );
}
