"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AboutIcon, BlogIcon, CaseStudiesIcon, MailIcon } from "@/components/icons";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { aboutPath, blogPath, homePath } from "@/i18n/paths";
import LogoMark from "./LogoMark";

type Copy = Pick<Dictionary, "header" | "common">;

/**
 * Home page header (Figma "Header"): logo and name on the left; Work, Blog,
 * About, Contact and the language switch on the right. Below `lg` the links
 * fold into a Menu button.
 */
export default function SiteHeader({
  locale,
  copy,
  switchHref,
  current,
  sections,
  sectionsCopy,
  bare,
  bareEnd,
}: {
  locale: Locale;
  copy: Copy;
  switchHref: string;
  /** The page the header is on; `home` links to its own sections with plain anchors. */
  current: "home" | "about" | "blog" | "work";
  /** On a long page: its sections, for a "jump to" button in the phone dock. */
  sections?: { id: string; label: string }[];
  sectionsCopy?: { short: string; title: string };
  /** No site top bar: just this row (back link etc.) plus the language switch. The phone dock stays. */
  bare?: ReactNode;
  /** Right end of the bare row, shown just left of the language switch. */
  bareEnd?: ReactNode;
}) {
  const { header, common } = copy;
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // The bottom nav is portalled to <body>: the header's entrance animation
  // leaves a transform on it, which would turn `fixed` into "fixed inside the header".
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // The dock slides away while scrolling down, so it never sits on the
  // content being read, and returns on scrolling up, at the top and at the
  // end of the page, or when something inside it takes focus.
  const [dockHidden, setDockHidden] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const sheetButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 80;
      if (y < 120 || nearEnd || y < last - 6) setDockHidden(false);
      else if (y > last + 6) setDockHidden(true);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!sheetOpen) return;
    sheetRef.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSheetOpen(false);
        sheetButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetOpen]);

  // On the home page the sections are plain anchors; elsewhere they go via the home path.
  const section = (id: string) => (current === "home" ? `#${id}` : homePath(locale, id));
  const items = [
    { id: "work", label: header.work, href: section("case-studies"), Icon: CaseStudiesIcon },
    { id: "blog", label: header.nav.blog, href: blogPath(locale), Icon: BlogIcon },
    { id: "about", label: header.nav.about, href: aboutPath(locale), Icon: AboutIcon },
    { id: "contact", label: header.contact, href: section("contact"), Icon: MailIcon },
  ];

  // Esc closes the menu and hands focus back to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass =
    "group inline-flex min-h-11 items-center gap-[7px] rounded-chrome px-1 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-ink transition-colors hover:text-accent-dark focus-visible:text-accent-dark";

  const other = common.otherLanguage;
  // The switcher always reads "EN / FI". The current language is plain text,
  // the other one is the link (written in its own language, see common.otherLanguage).
  const languages = [
    { code: "EN", current: locale === "en" },
    { code: "FI", current: locale === "fi" },
  ].map((l) => (l.current ? { ...l, href: "", lang: "", aria: "" } : { ...l, href: switchHref, lang: other.lang, aria: other.aria }));

  return (
    <header className="intro-stage relative" style={{ "--stage-delay": ".35s" } as React.CSSProperties}>
      {bare !== undefined && (
        <div className="flex flex-wrap items-center justify-between gap-x-6">
          {bare}
          <div className="ml-auto flex items-center gap-4">
            {bareEnd}
            <LanguageSwitch languages={languages} />
          </div>
        </div>
      )}
      <div className={`flex items-center justify-between gap-2 lg:gap-4 ${bare !== undefined ? "hidden" : ""}`}>
        <Link
          href={homePath(locale)}
          aria-label={header.home}
          className="flex min-h-11 min-w-0 items-center gap-[10px] rounded-chrome p-1 sm:gap-[14px] text-[#20170D] lg:gap-[17px] lg:p-[5px]"
        >
          <LogoMark className="h-[36px] w-auto shrink-0 sm:h-[41px] lg:h-[49px]" />
          <span className="flex flex-col">
            <span className="whitespace-nowrap font-display text-[13px] font-bold leading-5 tracking-[0.04em] sm:text-[14.3px] sm:tracking-[0.06em] lg:text-[17px] lg:leading-6">Berit Alasmäki</span>
            {/* A longer role (Finnish) gets tighter spacing so the Menu button keeps its room on a phone. */}
            <span className={`whitespace-nowrap text-[8.8px] uppercase leading-[12px] lg:text-[10.5px] lg:font-bold ${header.role.length > 16 ? "tracking-[0.14em] lg:tracking-[0.2em]" : "tracking-[0.27em]"}`}>{header.role}</span>
          </span>
        </Link>

        <nav aria-label={common.primaryNav} className="hidden items-center gap-9 lg:flex">
          {items.map(({ id, label, href, Icon }) => (
            <a key={id} href={href} aria-current={id === current ? "page" : undefined} className={`${linkClass} ${id === current ? "border-b-2 border-accent" : ""}`}>
              <Icon className="!h-[17px] !w-[17px]" />
              {label}
            </a>
          ))}
          <LanguageSwitch languages={languages} />
        </nav>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="home-menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-11 items-center gap-[7px] shrink-0 rounded-pill border-[1.5px] border-rule-strong bg-white px-3 font-display text-[12px] font-bold uppercase tracking-[0.06em] text-ink sm:px-4 sm:text-[13px] sm:tracking-[0.1em] lg:hidden"
        >
          <svg viewBox="0 0 18 18" aria-hidden="true" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            {open ? <path d="M4 4l10 10M14 4 4 14" /> : <path d="M2.5 5.5h13M2.5 9h13M2.5 12.5h13" />}
          </svg>
          {open ? header.menuClose : header.menu}
        </button>
      </div>

      {open && bare === undefined && (
        <nav
          id="home-menu"
          aria-label={common.primaryNav}
          className="absolute inset-x-0 top-full z-20 mt-3 flex flex-col gap-1 rounded-[28px] border border-rule-strong bg-white p-3 lg:hidden"
        >
          {items.map(({ id, label, href, Icon }) => (
            <a key={id} href={href} onClick={() => setOpen(false)} aria-current={id === current ? "page" : undefined} className={`${linkClass} px-4`}>
              <Icon className="!h-[17px] !w-[17px]" />
              {label}
            </a>
          ))}
          <div className="px-2 pt-1">
            <LanguageSwitch languages={languages} />
          </div>
        </nav>
      )}

      {mounted &&
        createPortal(
          <>
            {sheetOpen && sections && sectionsCopy && (
              <>
                <div aria-hidden="true" className="fixed inset-0 z-50 lg:hidden" onClick={() => setSheetOpen(false)} />
                <div
                  ref={sheetRef}
                  id="dock-sections"
                  role="dialog"
                  aria-label={sectionsCopy.title}
                  className="glass-dock fixed inset-x-4 bottom-[calc(max(12px,env(safe-area-inset-bottom))+84px)] z-50 rounded-[28px] p-3 lg:hidden"
                >
                  <p className="m-0 px-3 pb-1 pt-2 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-muted">{sectionsCopy.title}</p>
                  <ol className="m-0 flex list-none flex-col p-0">
                    {sections.map((item, i) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => setSheetOpen(false)}
                          className="flex min-h-11 items-center gap-3 rounded-[18px] px-3 font-display text-[15px] font-bold text-ink outline-none hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink"
                        >
                          <span aria-hidden="true" className="w-6 text-[11px] tracking-[0.08em] text-accent-dark">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </>
            )}
            <nav
              aria-label={common.primaryNav}
              onFocusCapture={() => setDockHidden(false)}
              inert={dockHidden && !sheetOpen}
              className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(12px,env(safe-area-inset-bottom))] transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden ${
                dockHidden && !sheetOpen ? "translate-y-[140%]" : ""
              }`}
            >
              <ul className="glass-dock pointer-events-auto m-0 flex list-none gap-1 rounded-[32px] p-[6px]">
                {items.map(({ id, label, href, Icon }) => {
                  const active = id === (current === "home" ? "work" : current);
                  return (
                    <li key={id}>
                      <a
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[56px] ${sections ? "min-w-[60px]" : "min-w-[68px]"} flex-col items-center justify-center gap-[3px] rounded-[26px] px-1.5 font-display text-[11px] font-bold leading-[14px] tracking-[0.02em] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink ${
                          active ? "glass-dock-active text-accent-dark" : "text-ink"
                        }`}
                      >
                        <Icon className="!h-[22px] !w-[22px]" />
                        {label}
                      </a>
                    </li>
                  );
                })}
                {sections && sectionsCopy && (
                  <li>
                    <button
                      ref={sheetButtonRef}
                      type="button"
                      aria-expanded={sheetOpen}
                      aria-controls="dock-sections"
                      onClick={() => setSheetOpen((v) => !v)}
                      className={`flex min-h-[56px] min-w-[60px] flex-col items-center justify-center gap-[3px] rounded-[26px] px-1.5 font-display text-[11px] font-bold leading-[14px] tracking-[0.02em] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink ${
                        sheetOpen ? "glass-dock-active text-accent-dark" : "text-ink"
                      }`}
                    >
                      <svg aria-hidden="true" viewBox="0 0 22 22" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <path d="M8 6h11M8 11h11M8 16h11M3.5 6h.01M3.5 11h.01M3.5 16h.01" />
                      </svg>
                      {sectionsCopy.short}
                    </button>
                  </li>
                )}
              </ul>
            </nav>
          </>,
          document.body
        )}
    </header>
  );
}

function LanguageSwitch({
  languages,
}: {
  languages: { code: string; current: boolean; href: string; lang: string; aria: string }[];
}) {
  return (
    <div className="inline-flex items-center rounded-pill border border-rule-strong px-1 font-display text-[13px] font-bold uppercase tracking-[0.1em]">
      {languages.map((l, i) => (
        <span key={l.code} className="inline-flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="text-muted">
              /
            </span>
          )}
          {l.current ? (
            <span aria-current="true" className="inline-flex min-h-11 items-center px-[7px] text-ink">
              {l.code}
            </span>
          ) : (
            <Link href={l.href} hrefLang={l.lang} lang={l.lang} aria-label={l.aria} data-sound="open" className="inline-flex min-h-11 items-center px-[7px] text-muted hover:text-ink focus-visible:text-ink">
              {l.code}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}
