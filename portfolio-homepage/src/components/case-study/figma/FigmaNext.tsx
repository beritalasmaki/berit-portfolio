import Image from "next/image";
import Link from "next/link";
import { getCaseStudy } from "@/data/case-studies";
import { caseStudyPath, type CaseStudySlug } from "@/data/case-studies/slugs";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** The "Next: …" card that ends a Figma-layout case study. */
export default function FigmaNext({
  locale,
  slug,
  copy,
}: {
  locale: Locale;
  slug: CaseStudySlug;
  copy: Dictionary["caseStudy"]["fig"];
}) {
  const study = getCaseStudy(locale, slug);
  if (!study) return null;
  return (
    <section id="other" aria-labelledby="next-h" className="border-t border-rule-strong pt-9">
      <Link
        href={caseStudyPath(locale, slug)}
        className="group grid grid-cols-1 items-center gap-6 rounded-[28px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-10"
      >
        <span className="relative block aspect-[520/300] w-full overflow-hidden rounded-[24px] border border-rule-strong bg-white">
          <Image
            src={study.thumbnail}
            alt=""
            fill
            sizes="(min-width: 1024px) 520px, 92vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </span>
        <span className="flex flex-col gap-4">
          <span id="next-h" className="font-display text-[28px] font-medium leading-[34px] text-ink lg:text-[34px] lg:leading-[42px]">
            {copy.nextPrefix} {study.title}
          </span>
          <span className="text-[17px] leading-[26px] text-body">{study.otherCaseStudyDescription}</span>
          <span className="inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-ink group-hover:text-accent-dark">
            {copy.viewUseCase}
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 7h10M8 3l4 4-4 4" />
            </svg>
          </span>
        </span>
      </Link>
    </section>
  );
}
