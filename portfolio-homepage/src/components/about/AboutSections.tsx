import Image from "next/image";
import type { ReactNode } from "react";
import SectionDivider from "@/components/home/SectionDivider";
import { site } from "@/data/site";
import Link from "next/link";
import type { BlogPost } from "@/data/blog/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { blogPath, postPath } from "@/i18n/paths";

type Copy = Dictionary["aboutPage"];

const label = "m-0 font-mono-label text-[11px] leading-[14px] tracking-[0.08em] uppercase text-muted";
const h2 = "m-0 font-display font-bold text-ink text-[32px] leading-[38px] tracking-[-0.03em] lg:text-[36px] lg:leading-[42px] lg:tracking-[-0.022em]";
const h3 = "m-0 font-display font-bold text-ink text-[21px] leading-[27px] tracking-[-0.01em]";

/** Divider, title column and content column (Figma "Split"). */
function Split({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="flex flex-col gap-6 lg:gap-10">
      <SectionDivider />
      <div className="flex flex-col gap-5 lg:flex-row lg:gap-14">
        <div className="flex flex-col gap-[10px] lg:w-[380px] lg:shrink-0">
          <h2 id={`${id}-heading`} className={h2}>
            {title}
          </h2>
          {subtitle && <p className="m-0 text-[16px] leading-[26px] text-body">{subtitle}</p>}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-5 lg:gap-6">{children}</div>
      </div>
    </section>
  );
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10l6-6M5 4h5v5" />
    </svg>
  );
}

export function AboutIntro({ copy }: { copy: Copy }) {
  const linkClass =
    "inline-flex min-h-11 items-center gap-2 text-[14px] leading-5 font-semibold text-ink hover:text-accent-dark focus-visible:text-accent-dark lg:min-h-0";
  return (
    <section aria-labelledby="about-heading" className="flex flex-col gap-8 lg:gap-12">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
        <div className="flex flex-col gap-[18px] lg:w-[622px] lg:shrink-0 lg:gap-[22px] lg:pt-[42px]">
          <h1 id="about-heading" className="m-0 font-display font-bold text-ink text-[56px] leading-[56px] tracking-[-0.03em] lg:text-[clamp(64px,6.67vw,96px)] lg:leading-none">
            {copy.title}
          </h1>
          <p className="m-0 text-[18px] leading-[29px] text-body">{copy.lead}</p>
          {copy.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="m-0 text-[16px] leading-[26px] text-body">
              {p}
            </p>
          ))}
        </div>
        <div className="relative mx-auto w-full max-w-[480px] lg:mx-0 lg:flex-1">
          <Image
            src="/about/portrait.png"
            alt={copy.portraitAlt}
            width={477}
            height={511}
            priority
            sizes="(min-width: 1024px) 480px, 90vw"
            className="h-auto w-full"
          />
        </div>
      </div>

      <dl className="m-0 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-12">
        {[copy.facts.location, copy.facts.languages].map((fact) => (
          <div key={fact.label} className="flex flex-col gap-[10px]">
            <dt className={label}>{fact.label}</dt>
            <dd className="m-0 text-[14px] leading-5 font-semibold text-ink">
              {fact.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </dd>
          </div>
        ))}
        <div className="flex flex-col gap-[10px]">
          <dt className={label}>{copy.facts.contact.label}</dt>
          <dd className="m-0 flex flex-col gap-2 lg:gap-2">
            <a href={`mailto:${site.email}`} className={linkClass}>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
                <rect x="1" y="2.5" width="12" height="9" rx="1.5" />
                <path d="M1.5 4 L7 8 L12.5 4" />
              </svg>
              {site.email}
            </a>
            <a href={site.linkedinUrl} target="_blank" rel="noreferrer" data-sound="social" className={linkClass}>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
                <path d="M1 4.8h2.5V13H1zM2.25 1a1.45 1.45 0 110 2.9 1.45 1.45 0 010-2.9zM5.3 4.8h2.4v1.1c.4-.7 1.2-1.3 2.5-1.3 2.4 0 2.8 1.6 2.8 3.6V13h-2.5V8.9c0-1 0-2.1-1.3-2.1s-1.5 1-1.5 2V13H5.3z" />
              </svg>
              {copy.facts.contact.linkedin}
              <span className="sr-only"> {copy.education.opensNewTab}</span>
            </a>
            <a href={site.githubUrl} target="_blank" rel="noreferrer" data-sound="social" className={linkClass}>
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
              </svg>
              {copy.facts.contact.github}
              <span className="sr-only"> {copy.education.opensNewTab}</span>
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}

export function Experience({ copy }: { copy: Copy["experience"] }) {
  return (
    <Split id="experience" title={copy.title}>
      <ol className="m-0 flex list-none flex-col p-0">
        {copy.jobs.map((job, i) => (
          <li key={job.company} className={`flex flex-col gap-2 py-6 ${i === 0 ? "pt-0" : ""} ${i < copy.jobs.length - 1 ? "border-b border-rule-strong" : "pb-0"}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className={h3}>{job.company}</h3>
              <p className={label}>{job.years}</p>
            </div>
            <p className="m-0 text-[14px] leading-5 font-semibold text-ink">{job.role}</p>
            <p className="m-0 text-[14px] leading-5 font-semibold text-body">{job.summary}</p>
          </li>
        ))}
      </ol>
    </Split>
  );
}

export function Education({ copy }: { copy: Copy["education"] }) {
  const [mba, bba] = copy.degrees;
  return (
    <Split id="education" title={copy.title}>
      <div className="flex flex-col gap-2 border-b border-rule-strong pb-6">
        <h3 className={h3}>{mba.name}</h3>
        <p className="m-0 text-[14px] leading-5 font-semibold text-muted">{mba.school}</p>
        <div className="mt-4 flex flex-col gap-[6px] border-l-[3px] border-accent py-[6px] pl-4">
          <p className={label}>{copy.thesisLabel}</p>
          <p className="m-0 text-[14px] leading-5 font-semibold text-ink">{copy.thesisTitle}</p>
          <a
            href={copy.thesisUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 self-start text-[13px] font-semibold text-accent-dark underline-offset-4 hover:underline focus-visible:underline lg:min-h-0"
          >
            {copy.thesisLink}
            <span className="sr-only"> {copy.opensNewTab}</span>
            <ExternalIcon />
          </a>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className={h3}>{bba.name}</h3>
        <p className="m-0 text-[14px] leading-5 font-semibold text-muted">{bba.school}</p>
      </div>
    </Split>
  );
}

function Pills({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-[14px]">
      <h3 className={label}>{heading}</h3>
      <ul className="m-0 flex list-none flex-wrap gap-[10px] p-0">
        {items.map((item) => (
          <li key={item} className="rounded-pill border-[1.5px] border-rule-strong bg-white px-4 py-[9px] text-[14px] leading-5 font-semibold text-ink">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills({ copy }: { copy: Copy["skills"] }) {
  return (
    <Split id="skills" title={copy.title}>
      <div className="flex flex-col gap-6">
        <Pills heading={copy.skillsLabel} items={copy.skills} />
        <Pills heading={copy.toolsLabel} items={copy.tools} />
      </div>
    </Split>
  );
}

const ICONS = ["icon-push-back", "icon-coffee", "icon-details", "icon-feedback", "icon-both-sides"];

export function WorkingWithMe({ copy }: { copy: Copy["working"] }) {
  return (
    <Split id="working" title={copy.title} subtitle={copy.subtitle}>
      <ul className="m-0 flex list-none flex-col p-0">
        {copy.rows.map((row, i) => (
          <li key={row.title} className={`flex gap-4 py-5 ${i === 0 ? "pt-0" : ""} ${i < copy.rows.length - 1 ? "border-b border-rule-strong" : "pb-0"}`}>
            <Image src={`/about/${ICONS[i]}.png`} alt="" width={64} height={64} className="h-16 w-16 shrink-0" />
            <div className="flex min-w-0 flex-col gap-[6px]">
              <h3 className={h3}>{row.title}</h3>
              <p className="m-0 text-[14px] leading-5 font-semibold text-body">{row.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Split>
  );
}

function LinkedInGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="currentColor">
      <path d="M1 4.8h2.5V13H1zM2.25 1a1.45 1.45 0 110 2.9 1.45 1.45 0 010-2.9zM5.3 4.8h2.4v1.1c.4-.7 1.2-1.3 2.5-1.3 2.4 0 2.8 1.6 2.8 3.6V13h-2.5V8.9c0-1 0-2.1-1.3-2.1s-1.5 1-1.5 2V13H5.3z" />
    </svg>
  );
}

/** Phone only: the longer story under the intro (Figma mobile "About me"). */
export function AboutMe({ copy, opensNewTab }: { copy: Copy["aboutMe"]; opensNewTab: string }) {
  return (
    <section aria-labelledby="about-me-heading" className="flex flex-col gap-5 lg:hidden">
      <h2 id="about-me-heading" className={h2}>
        {copy.title}
      </h2>
      <div className="flex flex-col gap-5">
        {copy.paragraphs.map((p) => (
          <p key={p.slice(0, 24)} className="m-0 text-[16px] leading-[26px] text-body">
            {p}
          </p>
        ))}
      </div>
      <a
        href={site.linkedinUrl}
        target="_blank"
        rel="noreferrer"
        data-sound="social"
        className="inline-flex min-h-11 items-center gap-2 self-start rounded-pill border-[1.5px] border-rule-strong bg-white px-4 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-ink hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <LinkedInGlyph />
        {copy.linkedin}
        <span className="sr-only">{opensNewTab}</span>
      </a>
    </section>
  );
}

/** Phone only: the two newest posts as round links (Figma mobile "How I think"). */
export function HowIThink({ copy, posts, locale }: { copy: Copy["think"]; posts: BlogPost[]; locale: Locale }) {
  return (
    <section aria-labelledby="think-heading" className="flex flex-col gap-5 lg:hidden">
      <SectionDivider />
      <h2 id="think-heading" className={h2}>
        {copy.title}
      </h2>
      <p className="m-0 text-[16px] leading-[26px] text-body">{copy.subtitle}</p>
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={postPath(locale, post.slug)}
              className="flex aspect-square flex-col items-center justify-center gap-2 rounded-full border-[1.5px] border-accent p-5 text-center outline-none hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="font-mono-label text-[11px] leading-[14px] tracking-[0.08em] text-muted">{post.date.slice(0, 4)}</span>
              <span className="text-[14px] leading-5 font-semibold text-ink text-balance">{post.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={blogPath(locale)}
        className="inline-flex min-h-11 items-center gap-2 self-start font-display text-[11px] font-bold tracking-[0.08em] text-accent-dark uppercase outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {copy.allPosts}
        <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
