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
  children,
}: {
  locale: Locale;
  t: Dictionary;
  switchHref: string;
  backLabel: string;
  children: ReactNode;
}) {
  return (
    <HomeShell page="home">
      <SiteHeader locale={locale} copy={{ header: t.header, common: t.common }} switchHref={switchHref} current="work" />
      <main id="main" tabIndex={-1} className="flex flex-col gap-[clamp(48px,5vw,64px)] outline-none">
        <Link
          href={homePath(locale, "case-studies")}
          data-sound="back"
          className="-mb-4 inline-flex min-h-11 items-center self-start font-display text-[11px] font-bold tracking-[0.08em] text-muted uppercase outline-none hover:text-ink focus-visible:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          ← {backLabel}
        </Link>
        {children}
        <Contact copy={t.contactHome} name={t.site.name} role={t.header.role} />
      </main>
    </HomeShell>
  );
}
