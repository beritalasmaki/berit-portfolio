import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BackToTop from "@/components/BackToTop";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import TableOfContents, { type TocItem } from "@/components/case-study/TableOfContents";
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
import CaseStudyThumbnail from "@/components/case-study/CaseStudyThumbnail";
import { getCaseStudy } from "@/data/case-studies";
import { caseStudyPath } from "@/data/case-studies/slugs";
import { siteUrl } from "@/data/site";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { absoluteUrl, homePath, postPath, workPath } from "@/i18n/paths";
import { JsonLd, breadcrumbJsonLd, personNode } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

/* The design system use case. It is its own route rather than an entry in the
 * case-study registry, so it never appears as a card on the homepage; the
 * "View use case" link on the design system row is how visitors get here.
 * Content is English only for now, so the Finnish address is not generated. */

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }];
}

const slug = "design-system";
const title = "DS by Berit: a Design System";
const description =
  "A token-first design system I built as a work sample: a Figma UI kit and a coded component library that stay in sync, with documentation for designers, developers and product owners.";

const siteUrlDs = "https://design-system-use-case.vercel.app/";
const figmaUrl = "https://www.figma.com/design/WlwWrwDWzt5shl0sYocASJ/Design-System-by-Berit?node-id=4-4";
const thesisUrl = "https://www.theseus.fi/items/f6a21835-ccc6-496c-b6a3-341a814a798c";
const blogSlug = "how-to-start-design-system-work";

const img = (name: string) => `/ds/usecase/${name}`;

const toc: TocItem[] = [
  { id: "why", label: "Why I built it" },
  { id: "parts", label: "Parts" },
  { id: "atomic", label: "Atomic Design" },
  { id: "figma", label: "Figma" },
  { id: "code", label: "Code" },
  { id: "sync", label: "Sync" },
  { id: "multi-brand", label: "Multi-brand" },
  { id: "success", label: "Measuring success" },
  { id: "explore", label: "Explore" },
  { id: "next", label: "Next use case" },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    title: `${title} | ${t.meta.titleSuffix}`,
    description,
    paths: { en: workPath("en", slug) },
    siteName: t.site.name,
  });
}

const chip =
  "inline-flex items-center gap-2 rounded-pill border-[1.5px] border-rule-strong bg-white py-[11px] pl-[18px] pr-4 text-nav font-semibold text-ink transition-[border-color] duration-200 ease-linear hover:border-accent focus-visible:border-accent";

function Meta({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="font-mono-label text-mono-label uppercase text-muted">{label}</dt>
      <dd className="m-0 flex flex-col text-body-sm text-ink">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </dd>
    </div>
  );
}

function ExternalCard({ href, title: t, sub }: { href: string; title: string; sub: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-2 rounded-card border border-rule bg-white p-card-pad focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
    >
      <span className="text-body-em font-bold text-ink decoration-accent underline-offset-4 group-hover:underline">
        {t}
        <span className="sr-only"> (opens in a new tab)</span>
        <span aria-hidden="true"> ↗</span>
      </span>
      <span className="text-body-sm text-muted [overflow-wrap:anywhere]">{sub}</span>
    </a>
  );
}

export default async function DesignSystemUseCasePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale) || rawLocale !== "en") notFound();
  const locale: Locale = rawLocale;
  const t = getDictionary(locale);
  const cs = t.caseStudy;
  const path = workPath(locale, slug);
  const next = getCaseStudy(locale, "education-platform")!;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: title,
              description,
              inLanguage: "en",
              url: absoluteUrl(siteUrl, path),
              mainEntityOfPage: absoluteUrl(siteUrl, path),
              image: `${siteUrl}${img("hero.png")}`,
              author: { "@id": `${siteUrl}/#person` },
              about: "Design systems",
            },
            personNode(locale, t),
            breadcrumbJsonLd([
              { name: t.site.name, path: homePath(locale) },
              { name: title, path },
            ]),
          ],
        }}
      />
      <Header
        locale={locale}
        copy={{ header: t.header, common: t.common, site: t.site }}
        switchHref={homePath("fi")}
        backHref={homePath(locale)}
        backLabel="Back to start page"
      />
      <main className="px-gutter pt-6 pb-24">
        <div className="grid grid-cols-1 gap-x-16 lg:grid-cols-[280px_minmax(0,1fr)]">
          <TableOfContents items={toc} title={cs.onThisPage} navigateLabel={cs.navigateTo} />

          <div className="flex min-w-0 flex-col gap-[clamp(48px,5vw,64px)]">
            {/* Hero */}
            <Reveal>
              <header className="flex flex-col gap-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-grid-gap-lg">
                  <h1 className="m-0 text-hero text-ink text-balance">{title}</h1>
                  <p className="m-0 self-end text-lead text-body text-pretty">{description}</p>
                </div>
                <dl className="m-0 grid grid-cols-1 gap-6 border-t border-rule pt-6 sm:grid-cols-2 lg:grid-cols-4">
                  <Meta label="Role" items={["Own project", "Designer and front-end developer"]} />
                  <Meta
                    label="My responsibilities"
                    items={["Design system foundations", "Figma UI kit and components", "Documentation and code"]}
                  />
                  <Meta label="Industry" items={["Design systems", "Product design"]} />
                  <Meta label="Application" items={["Tokens and foundations", "Component library", "Documentation site"]} />
                </dl>
                <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
                  {[
                    { href: siteUrlDs, label: "Live site" },
                    { href: figmaUrl, label: "UI kit in Figma" },
                  ].map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className={chip}>
                        {l.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                        <span aria-hidden="true" className="text-accent-dark">↗</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <Link href={postPath(locale, blogSlug)} className={chip}>
                      Blog: How to start design system work
                      <span aria-hidden="true" className="text-accent-dark">→</span>
                    </Link>
                  </li>
                  <li>
                    <a href={thesisUrl} target="_blank" rel="noopener noreferrer" className={chip}>
                      Thesis (in Finnish)
                      <span className="sr-only"> (opens in a new tab)</span>
                      <span aria-hidden="true" className="text-accent-dark">↗</span>
                    </a>
                  </li>
                </ul>
                <div className="glass rounded-card p-4 sm:p-8">
                  <Image
                    src={img("hero.png")}
                    alt="The design system's reference site: the start page with its system map, and the Cards and Colors documentation pages."
                    width={2336}
                    height={1816}
                    priority
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="h-auto w-full rounded-frame"
                  />
                </div>
              </header>
            </Reveal>

            <Reveal>
              <Section
                id="why"
                title="Why I built it"
                lead="A work sample that shows how I would build a design system"
                intro="I wanted to show, with something real, how I would build a design system: what it consists of, how the parts fit together and how it works both in Figma and in code. So instead of describing one, I built it."
              />
            </Reveal>

            <Reveal>
              <Section
                id="parts"
                title="What a design system is made of"
                lead="Five parts that feed each other"
                intro="Tokens are the foundation. Guidelines and a UI kit build on them, a coded component library makes them usable, and a reference site shows everything in one place. The applications then use the system."
              >
                <PartsDiagram />
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="atomic"
                title="Why Atomic Design"
                lead="Small parts make a system flexible"
                intro="I chose Atomic Design because I had already used it in the Municipal Education System project, and it worked. Components were broken into sensible pieces, so they were easy to change when needs changed. It also gives designers and developers the same words for the same things."
              >
                <LabelExample />
                <AtomicTiers />
                <p className={PARA}>
                  This is why I would choose it again: every part is made only once, new views come together quickly from
                  tested parts, it fits on top of existing work, and the system can grow only when there is a real need.
                </p>
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="figma"
                title="How it works in Figma"
                lead="The UI kit mirrors the code"
                intro="The Figma UI kit is the design-side mirror of the coded system. Both use the same token names and the same structure, so designers and developers talk about the same things."
              >
                <CardGrid cols={3}>
                  <Card title="Variables for tokens">
                    Figma variables use the token names from the code, with slashes instead of dots: color/content/primary,
                    space/4, radius/md.
                  </Card>
                  <Card title="One page per component">
                    Every mode is labelled, with a Light and a Dark theme. Small shared pieces such as the icon button,
                    checkboxes and stepper parts live on the Atoms page.
                  </Card>
                  <Card title="Organised like the model">
                    Tokens first, then atoms, molecules, organisms and templates. The file is structured the same way as the
                    documentation.
                  </Card>
                </CardGrid>
                <Figure
                  src={img("figma-file-organisation.png")}
                  width={751}
                  height={317}
                  alt="The page list of the Figma file: tokens as their own section, followed by atoms, molecules, organisms and templates."
                  caption="The structure of my Figma file: tokens as their own section, followed by atoms, molecules, organisms and templates."
                  sizes="(min-width: 1024px) 60vw, 100vw"
                />
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="code"
                title="How it works in code"
                lead="Tokens first, then components, then documentation"
                intro="The system is a Next.js, React and TypeScript application. Tokens live in two layers, and components use only the semantic ones, so the look can change without breaking how components work."
              >
                <CardGrid cols={2}>
                  <Card title="Primitive tokens">
                    Raw values: colour, spacing, type, shape, borders, elevation and motion.
                    <Code>color.orange.500 · space.4 · radius.md</Code>
                  </Card>
                  <Card title="Semantic tokens">
                    Intent: what a value is for. Components consume these.
                    <Code>color.action.primary · color.content.muted · color.focus.ring</Code>
                  </Card>
                </CardGrid>
                <CardGrid cols={3}>
                  <Card title="Documented next to a working example">
                    Every component shows its modes (hover, active, selected, disabled, loading, Light and Dark) and has
                    View, CSS and JavaScript tabs, so behaviour and implementation sit side by side.
                  </Card>
                  <Card title="Accessible by default">
                    Skip link and visible focus, navigation landmarks, native buttons and links, real table markup with
                    captions and scoped headers, labelled form controls and support for reduced motion.
                  </Card>
                  <Card title="Guides for each role">
                    Getting started guides for designers, developers and product owners explain how to use the system.
                  </Card>
                </CardGrid>
                <div className="grid grid-cols-1 gap-grid-gap sm:grid-cols-2">
                  <Figure
                    src={img("buttons.png")}
                    width={1440}
                    height={900}
                    alt="The Buttons page of the documentation site, with usage guidance and the View, CSS and JavaScript tabs."
                    caption="Buttons: usage, variants and modes, with View, CSS and JavaScript tabs"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  />
                  <Figure
                    src={img("colors.png")}
                    width={1440}
                    height={900}
                    alt="The Colors page of the documentation site, explaining the two token layers."
                    caption="Colours: two layers, semantic roles on top of raw values"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  />
                </div>
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="sync"
                title="Keeping Figma and code in sync"
                lead="Designed in Figma first, then built in code"
                intro="Changes start in Figma. The tokens and components in code are then updated by hand to match, using the same names. It is simple, and it works for a small system."
              >
                <CardGrid cols={3}>
                  <Card title="What I would improve next">
                    Refine the component APIs, add interaction tests, improve the mobile navigation and add more realistic
                    examples.
                  </Card>
                  <Card title="Connect Figma and code properly">
                    Figma Code Connect would show the React components when a component is inspected in Figma. It is not
                    set up yet because it needs an Organization or Enterprise plan.
                  </Card>
                  <Card title="A system also needs governance">
                    Components are not enough. A design system needs an owner, rules for contributions and a way to adopt
                    it. My thesis looks at exactly this.
                  </Card>
                </CardGrid>
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="multi-brand"
                title="Built for more than one brand"
                lead="Tokens describe behaviour, not only values"
                intro="A multi-brand system needs one predictable way to resolve theme, brand and context. Dan Mall's view: start from shared needs, not from the foundations."
              >
                <CardGrid cols={3}>
                  <Card title="Meaning, not hex codes">
                    Components use meaning, such as the action colour. A brand changes how that meaning looks.
                  </Card>
                  <Card title="One resolution order">
                    Each property is looked up in the same order: core, brand, theme, context. A later layer wins only if it
                    defines the value.
                  </Card>
                  <Card title="Brands are not only add-ons">
                    A brand may not need some variants at all, so the system must allow removing, not just swapping.
                  </Card>
                </CardGrid>
                <p className={PARA}>
                  <strong className="font-bold text-ink">Why a shared core?</strong> Components and accessibility are built
                  and tested once, a new brand means new values instead of a new system, and people meet the same logic
                  everywhere. When brands differ a lot in structure or behaviour, separate systems can be better. I share
                  what is the same and let each brand decide what looks different.
                </p>
                <p className={PARA}>
                  <strong className="font-bold text-ink">The core can be an existing library</strong>, such as Chakra UI.
                  Components and accessibility come ready, and I build the tokens, brand mapping and Figma library on top.
                  If a brand needs something the library does not allow, I climb a short ladder and stop at the first step
                  that works:
                </p>
                <LadderPills steps={["Tokens and theme", "Variants and props", "Wrap library parts", "Build my own"]} />
                <p className={PARA}>
                  Needs show up along the way and cannot be predicted. When they do, I still build from the existing parts
                  if possible.
                </p>
                <MultiBrandDiagram />
                <ResolutionOrder />
              </Section>
            </Reveal>

            <Reveal>
              <Section
                id="success"
                title="How I would measure success"
                lead="People succeed, not systems"
                intro="Efficiency and consistency are the usual promises. Adoption is the signal that ties them together."
              >
                <CardGrid cols={3}>
                  <Card title="Efficiency and consistency">
                    Time from feature to team, fewer bugs, and less redundant CSS, followed with a tool such as CSS Stats.
                  </Card>
                  <Card title="Agents change the metrics">
                    Check if generated code uses tokens and components, and how well an agent reads the token files. Example
                    and result to be added.
                  </Card>
                  <Card title="OKRs and people">
                    Grade key results 0 to 10 and aim for 6 to 8. Also follow turnover, satisfaction and engagement of the
                    people who use the system.
                  </Card>
                </CardGrid>
              </Section>
            </Reveal>

            <Reveal>
              <section id="explore" aria-labelledby="explore-heading" className="flex flex-col gap-6 border-t border-rule pt-10">
                <h2 id="explore-heading" className="m-0 font-mono-label text-mono-label uppercase text-accent-dark">
                  Explore the design system
                </h2>
                <div className="grid grid-cols-1 gap-grid-gap md:grid-cols-3">
                  <ExternalCard href={siteUrlDs} title="Design system example site" sub="design-system-use-case.vercel.app" />
                  <ExternalCard href={figmaUrl} title="UI kit in Figma" sub="Design System by Berit" />
                  <ExternalCard
                    href={thesisUrl}
                    title="My thesis on Theseus"
                    sub="Governance, contribution model, migration and adoption"
                  />
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section id="next" aria-labelledby="next-heading" className="border-t border-rule pt-10">
                <h2 id="next-heading" className="sr-only">
                  Next use case
                </h2>
                <article data-ripple className="glass overflow-hidden rounded-card">
                  <Link
                    href={caseStudyPath(locale, "education-platform")}
                    data-sound="open"
                    className="group flex flex-col md:flex-row md:items-stretch focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-[-2px]"
                  >
                    <div className="md:w-2/5 md:shrink-0">
                      <CaseStudyThumbnail study={next} sizes="(min-width: 768px) 30vw, 100vw" />
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-4 p-card-pad">
                      <p className="m-0 text-card-h3 text-ink decoration-accent underline-offset-4 group-hover:underline">
                        Next: Municipal Education System
                      </p>
                      <p className="m-0 text-body-lg text-body">
                        Seven municipalities&apos; school systems brought together into one platform
                      </p>
                      <span className="self-start whitespace-nowrap border-b border-accent pb-2 text-nav font-semibold text-ink transition-[border-color] duration-200 ease-linear group-hover:border-accent-dark">
                        View use case →
                      </span>
                    </div>
                  </Link>
                </article>
              </section>
            </Reveal>

            <ContactSection copy={t.contact} />
          </div>
        </div>
      </main>
      <Footer copy={{ footer: t.footer, site: t.site }} />
      <BackToTop label={t.common.backToTop} />
    </>
  );
}
