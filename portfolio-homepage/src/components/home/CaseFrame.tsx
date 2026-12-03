import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { homePath } from "@/i18n/paths";
import Contact from "./Contact";
import HomeShell from "./HomeShell";
import SiteHeader from "./SiteHeader";

/**
 * The redesigned page frame for case study pages: the new header with Work
 * marked as current, a back link, the page itself, and the contact block
 * with the footer.
 */
export default function CaseFrame({
  locale,
  t,
  switchHref,
  backLabel,
  trailing,
  bare,
  sections,
  sectionsCopy,
  children,
}: {
  locale: Locale;
  t: Dictionary;
  switchHref: string;
  backLabel: string;
  /** Right end of the back-link row, e.g. a "Next use case" link. */
  trailing?: ReactNode;
  /** Drop the site top bar (the Figma case layout has none): only the back row and the language switch remain. */
  bare?: boolean;
  /** Sections of a long page, for the phone dock's jump button. */
  sections?: { id: string; label: string }[];
  sectionsCopy?: { short: string; title: string };
  children: ReactNode;
}) {
  const backRow = (
    <div className="flex flex-wrap items-center gap-x-6">
      <Link
        href={homePath(locale, "case-studies")}
        data-sound="back"
        className="inline-flex min-h-11 items-center self-start font-display text-[11px] font-bold tracking-[0.08em] text-muted uppercase outline-none hover:text-ink focus-visible:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        ← {backLabel}
      </Link>
    </div>
  );

  return (
    <HomeShell page="home">
      <SiteHeader locale={locale} copy={{ header: t.header, common: t.common }} switchHref={switchHref} current="work" sections={sections} sectionsCopy={sectionsCopy} bare={bare ? backRow : undefined} bareEnd={bare ? trailing : undefined} />
      <main id="main" tabIndex={-1} className="flex flex-col gap-[clamp(48px,5vw,64px)] outline-none">
        {!bare && (
        <div className="-mb-4 flex flex-wrap items-center justify-between gap-x-6">
          <Link
            href={homePath(locale, "case-studies")}
            data-sound="back"
            className="inline-flex min-h-11 items-center self-start font-display text-[11px] font-bold tracking-[0.08em] text-muted uppercase outline-none hover:text-ink focus-visible:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            ← {backLabel}
          </Link>
          {trailing}
        </div>
        )}
        {children}
        <Contact copy={t.contactHome} name={t.site.name} role={t.header.role} />
      </main>
    </HomeShell>
  );
}
