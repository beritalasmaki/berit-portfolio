import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BackToTop from "@/components/BackToTop";
import CaseFrame from "@/components/home/CaseFrame";
import Reveal from "@/components/Reveal";
import FigmaNav from "@/components/case-study/figma/FigmaNav";
import FigmaNext from "@/components/case-study/figma/FigmaNext";
import {
  AtomicTiers,
  Card,
  CardGrid,
  Code,
  Figure,
  LabelExample,
  LadderPills,
  MultiBrandDiagram,
  PARA,
  PartsDiagram,
  ResolutionOrder,
  Section,
} from "@/components/ds-use-case/parts";
import { caseStudyPath } from "@/data/case-studies/slugs";
import { getDsUseCaseCopy } from "@/data/ds-use-case";
import { siteUrl } from "@/data/site";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { absoluteUrl, homePath, postPath, workPath } from "@/i18n/paths";
import { JsonLd, breadcrumbJsonLd, personNode } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

/* The design system use case. It is its own route rather than an entry in the
 * case-study registry, so it never appears as a card on the homepage; the
 * "View use case" link on the design system row is how visitors get here.
 * Its words, in both languages, live in `src/data/ds-use-case.ts`. */

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const slug = "design-system";

const siteUrlDs = "https://design-system-use-case.vercel.app/";
const figmaUrl = "https://www.figma.com/design/WlwWrwDWzt5shl0sYocASJ/Design-System-by-Berit?node-id=4-4";
const thesisUrl = "https://www.theseus.fi/items/f6a21835-ccc6-496c-b6a3-341a814a798c";

const img = (name: string) => `/ds/usecase/${name}`;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  const c = getDsUseCaseCopy(locale);
  return pageMetadata({
    locale,
    title: `${c.title} | ${t.meta.titleSuffix}`,
    description: c.description,
    paths: { en: workPath("en", slug), fi: workPath("fi", slug) },
    siteName: t.site.name,
  });
}

const chip =
  "inline-flex items-center gap-2 rounded-pill border-[1.5px] border-rule-strong bg-white py-[11px] pl-[18px] pr-4 text-nav font-semibold text-ink transition-[border-color] duration-200 ease-linear hover:border-accent focus-visible:border-accent";

function Meta({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="m-0 font-display text-[11px] font-bold uppercase leading-[14px] tracking-[0.08em] text-muted">{label}</dt>
      <dd className="m-0 flex flex-col text-[15px] leading-5 text-ink lg:text-[16px]">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </dd>
    </div>
  );
}

function ExternalCard({ href, title: t, sub, newTab }: { href: string; title: string; sub: string; newTab: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-2 rounded-[28px] border border-rule-strong bg-white/85 p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
    >
      <span className="text-body-em font-bold text-ink decoration-accent underline-offset-4 group-hover:underline">
        {t}
        <span className="sr-only"> {newTab}</span>
        <span aria-hidden="true"> ↗</span>
      </span>
      <span className="text-body-sm text-muted [overflow-wrap:anywhere]">{sub}</span>
    </a>
  );
}

export default async function DesignSystemUseCasePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const other: Locale = locale === "en" ? "fi" : "en";
  const t = getDictionary(locale);
  const c = getDsUseCaseCopy(locale);
  const toc = c.toc;
  const cs = t.caseStudy;
  const path = workPath(locale, slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: c.title,
              description: c.description,
              inLanguage: locale,
              url: absoluteUrl(siteUrl, path),
              mainEntityOfPage: absoluteUrl(siteUrl, path),
              image: `${siteUrl}${img("hero.png")}`,
              author: { "@id": `${siteUrl}/#person` },
              about: c.about,
            },
            personNode(locale, t),
            breadcrumbJsonLd([
              { name: t.site.name, path: homePath(locale) },
              { name: c.title, path },
            ]),
          ],
        }}
      />
      <CaseFrame
        locale={locale}
        t={t}
        switchHref={workPath(other, slug)}
        backLabel={c.backLabel}
        bare
        sections={toc}
        sectionsCopy={{ short: cs.fig.sectionsShort, title: cs.fig.pageNav }}
        trailing={
          <Link
            href={caseStudyPath(locale, "education-platform")}
            className="inline-flex min-h-11 items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-muted outline-none hover:text-ink focus-visible:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {cs.fig.nextUseCase} →
          </Link>
        }
      >
        <div className="flex flex-col gap-[clamp(48px,6vw,88px)]">
            {/* Hero */}
            <Reveal>
              <header className="flex flex-col gap-10 lg:gap-12">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-14">
                  <h1 className="m-0 font-display text-[clamp(40px,4.5vw,58px)] font-medium leading-[1.0] tracking-[-0.01em] text-ink text-balance">{c.title}</h1>
                  <p className="m-0 font-display text-[18px] font-medium leading-[27px] text-body lg:pt-2 lg:text-[22px] lg:leading-[29px]">{c.description}</p>
                </div>
                <dl className="m-0 grid grid-cols-1 gap-6 border-t border-rule-strong pt-6 sm:grid-cols-2 lg:grid-cols-4">
                  {c.meta.map((m) => (
                    <Meta key={m.label} label={m.label} items={m.items} />
                  ))}
                </dl>
                <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
                  {[
                    { href: siteUrlDs, label: c.links.site },
                    { href: figmaUrl, label: c.links.figma },
                  ].map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className={chip}>
                        {l.label}
                        <span className="sr-only"> {c.opensNewTab}</span>
                        <span aria-hidden="true" className="text-accent-dark">↗</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <Link href={postPath(locale, c.blogSlug)} className={chip}>
                      {c.links.blog}
                      <span aria-hidden="true" className="text-accent-dark">→</span>
                    </Link>
                  </li>
                  <li>
                    <a href={thesisUrl} target="_blank" rel="noopener noreferrer" className={chip}>
                      {c.links.thesis}
                      <span className="sr-only"> {c.opensNewTab}</span>
                      <span aria-hidden="true" className="text-accent-dark">↗</span>
                    </a>
                  </li>
                </ul>
                <div className="glass rounded-card p-4 sm:p-8">
                  <Image
                    src={img("hero.png")}
                    alt={c.heroAlt}
                    width={2336}
                    height={1816}
                    priority
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="h-auto w-full rounded-frame"
                  />
                </div>
              </header>
            </Reveal>

            <div className="grid grid-cols-1 gap-x-0 lg:grid-cols-[240px_minmax(0,1fr)]">
            <FigmaNav items={toc} title={cs.fig.pageNav} />
            <div className="flex min-w-0 flex-col gap-[clamp(48px,6vw,88px)]">
            <Reveal>
              <Section
                id="why"
                {...c.why}
              />
            </Reveal>

            <Reveal>
              <Section
                id="parts"
                title={c.parts.title}
                lead={c.parts.lead}
                intro={c.parts.intro}
              >
                <PartsDiagram copy={c.parts.diagram} />
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="atomic"
                title={c.atomic.title}
                lead={c.atomic.lead}
                intro={c.atomic.intro}
              >
                <LabelExample copy={c.atomic.example} />
                <AtomicTiers tiers={c.atomic.tiers} />
                <p className={PARA}>{c.atomic.outro}</p>
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="figma"
                title={c.figma.title}
                lead={c.figma.lead}
                intro={c.figma.intro}
              >
                <CardGrid cols={3}>
                  {c.figma.cards.map((card) => (
                    <Card key={card.title} title={card.title}>
                      {card.body}
                    </Card>
                  ))}
                </CardGrid>
                <Figure
                  src={img("figma-file-organisation.png")}
                  width={751}
                  height={317}
                  alt={c.figma.figureAlt}
                  caption={c.figma.figureCaption}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                />
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="code"
                title={c.code.title}
                lead={c.code.lead}
                intro={c.code.intro}
              >
                <CardGrid cols={2}>
                  <Card title={c.code.primitive.title}>
                    {c.code.primitive.body}
                    <Code>color.orange.500 · space.4 · radius.md</Code>
                  </Card>
                  <Card title={c.code.semantic.title}>
                    {c.code.semantic.body}
                    <Code>color.action.primary · color.content.muted · color.focus.ring</Code>
                  </Card>
                </CardGrid>
                <CardGrid cols={3}>
                  {c.code.cards.map((card) => (
                    <Card key={card.title} title={card.title}>
                      {card.body}
                    </Card>
                  ))}
                </CardGrid>
                <div className="grid grid-cols-1 gap-grid-gap sm:grid-cols-2">
                  <Figure
                    src={img("buttons.png")}
                    width={1440}
                    height={900}
                    alt={c.code.buttonsAlt}
                    caption={c.code.buttonsCaption}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  />
                  <Figure
                    src={img("colors.png")}
                    width={1440}
                    height={900}
                    alt={c.code.colorsAlt}
                    caption={c.code.colorsCaption}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  />
                </div>
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="sync"
                title={c.sync.title}
                lead={c.sync.lead}
                intro={c.sync.intro}
              >
                <CardGrid cols={3}>
                  {c.sync.cards.map((card) => (
                    <Card key={card.title} title={card.title}>
                      {card.body}
                    </Card>
                  ))}
                </CardGrid>
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="multi-brand"
                title={c.multiBrand.title}
                lead={c.multiBrand.lead}
                intro={c.multiBrand.intro}
              >
                <CardGrid cols={3}>
                  {c.multiBrand.cards.map((card) => (
                    <Card key={card.title} title={card.title}>
                      {card.body}
                    </Card>
                  ))}
                </CardGrid>
                <p className={PARA}>
                  <strong className="font-bold text-ink">{c.multiBrand.sharedCore.strong}</strong>
                  {c.multiBrand.sharedCore.text}
                </p>
                <p className={PARA}>
                  <strong className="font-bold text-ink">{c.multiBrand.library.strong}</strong>
                  {c.multiBrand.library.text}
                </p>
                <LadderPills steps={c.multiBrand.ladder} />
                <p className={PARA}>{c.multiBrand.outro}</p>
                <MultiBrandDiagram copy={c.multiBrand.diagram} />
                <ResolutionOrder copy={c.multiBrand.resolution} />
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="success"
                title={c.success.title}
                lead={c.success.lead}
                intro={c.success.intro}
              >
                <CardGrid cols={3}>
                  {c.success.cards.map((card) => (
                    <Card key={card.title} title={card.title}>
                      {card.body}
                    </Card>
                  ))}
                </CardGrid>
              </Section>
            </Reveal>

            <Reveal>
              <section id="explore" aria-labelledby="explore-heading" className="flex flex-col gap-6 border-t border-dashed border-rule-strong pt-11">
                <h2 id="explore-heading" className="m-0 font-display text-[11px] font-bold uppercase leading-[14px] tracking-[0.08em] text-muted">
                  {c.explore.heading}
                </h2>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <ExternalCard href={siteUrlDs} {...c.explore.site} newTab={c.opensNewTab} />
                  <ExternalCard href={figmaUrl} {...c.explore.figma} newTab={c.opensNewTab} />
                  <ExternalCard href={thesisUrl} {...c.explore.thesis} newTab={c.opensNewTab} />
                </div>
              </section>
            </Reveal>
            </div>
            </div>

            <FigmaNext locale={locale} slug="education-platform" copy={cs.fig} />
        </div>
      </CaseFrame>
      <BackToTop label={t.common.backToTop} />
    </>
  );
}
