import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { CaseFigma, CaseStudy, FigmaStep } from "@/data/case-studies";
import type { Dictionary } from "@/i18n/dictionaries";
import BeforeAfter from "./BeforeAfter";
import FigmaAccordion from "./FigmaAccordion";
import FigmaFigures from "./FigmaFigures";
import FigmaNav from "./FigmaNav";
import ScrollingScreen from "./ScrollingScreen";
import FigmaVideo from "./FigmaVideo";
import HeroVideo from "./HeroVideo";
import { figmaSections } from "./sections";

/*
 * The case study page from the Figma "Use case Education" frame: hero with
 * meta facts and screenshot, "At a glance", then the sections in a wide column
 * next to a sticky page nav. Content comes from `study.figma`.
 */

const LABEL = "m-0 font-display text-[11px] font-bold uppercase leading-[14px] tracking-[0.08em] text-muted";
const CARD = "rounded-[28px] border border-rule-strong bg-white/85 shadow-[0_4px_20px_rgba(34,34,34,0.04)]";
const LEAD = "m-0 font-display text-[19px] font-bold leading-[26px] text-ink lg:text-[22px] lg:leading-[28px]";
const BODY = "m-0 max-w-[800px] text-[16px] leading-[26px] text-ink lg:text-[17px]";
const BAR = <span aria-hidden="true" className="block h-1 w-7 rounded-[2px] bg-accent" />;


function Section({
  id,
  heading,
  icon,
  children,
}: {
  id: string;
  heading: string;
  icon?: { src: string; width: number; height: number };
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-dashed border-rule-strong pt-11">
      <h2 id={`${id}-h`} className="m-0 flex items-center gap-[10px] font-display text-[32px] font-medium leading-[38px] text-ink lg:text-[40px] lg:leading-[42px]">
        {icon && <Image src={icon.src} alt="" width={icon.width} height={icon.height} aria-hidden="true" className="shrink-0" />}
        {heading}
      </h2>
      {children}
    </section>
  );
}

function Pill({ tone, children }: { tone: "view" | "edit"; children: ReactNode }) {
  return (
    <span
      className={`inline-flex min-h-9 items-center gap-2 self-start rounded-pill px-4 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-ink ${
        tone === "edit" ? "bg-accent" : "border border-rule-strong bg-white"
      }`}
    >
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {tone === "edit" ? (
          <path d="M11 2.5l2.5 2.5L5.5 13H3v-2.5L11 2.5z" />
        ) : (
          <>
            <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
            <circle cx="8" cy="8" r="2" />
          </>
        )}
      </svg>
      {children}
    </span>
  );
}

function Step({ step, copy }: { step: FigmaStep; copy: Dictionary["caseStudy"] }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h3 className="m-0 font-display text-[22px] font-medium leading-[28px] text-ink lg:text-[24px]">{step.title}</h3>
        <p className="m-0 max-w-[800px] text-[16px] leading-[26px] text-body lg:text-[17px]">{step.text}</p>
      </div>
      {step.compare && <BeforeAfter {...step.compare} />}
      {step.modes && (
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 sm:gap-5">
          {step.modes.map((mode) => (
            <li key={mode.label} className="flex flex-col gap-3">
              <Pill tone={mode.tone}>{mode.label}</Pill>
              <p className="m-0 text-[16px] leading-6 text-body">{mode.text}</p>
            </li>
          ))}
        </ul>
      )}
      {step.figures?.map((row) => (
        <div key={row.caption} className="flex flex-col gap-6">
          {row.images.length > 0 && (
            <FigmaFigures
              images={row.images}
              caption={row.caption}
              copy={copy}
              aspect={row.images.length === 1 && row.images[0].width / row.images[0].height > 1.5 ? 926 / 520 : undefined}
            />
          )}
          {row.video && <FigmaVideo video={row.video} playLabel={copy.fig.playDemo} />}
        </div>
      ))}
    </div>
  );
}

function ArrowRight() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#FC890C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden shrink-0 self-center lg:block">
      <path d="M4 11h13M12 6l5 5-5 5" />
    </svg>
  );
}

const TAG_STYLE = [
  "bg-[#fde9d2] text-[#8a4b08]",
  "bg-[#dff3e4] text-[#1f6b3a]",
  "bg-[#dce9fb] text-[#1d4f9e]",
];
const TEAL = "text-[#0d5c63]";

function AtomicBlock({ data }: { data: NonNullable<CaseFigma["designSystem"]>["atomic"] }) {
  const s = data.sample;
  const practice = (text: string) => (
    <div className="mt-auto flex flex-col gap-2 border-t border-rule-strong pt-4">
      <p className={`${LABEL} !text-[10px]`}>{data.inPractice}</p>
      <p className="m-0 text-[13px] leading-[19px] text-body">{text}</p>
    </div>
  );
  return (
    <div className="flex flex-col gap-5 rounded-[28px] bg-[#f4f2ee] p-5 lg:p-7">
      <p className={LABEL}>{data.label}</p>
      <p className="m-0 max-w-[820px] text-[16px] leading-6 text-body">{data.intro}</p>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-3">
        {/* Atoms */}
        <div className="flex min-w-0 flex-col gap-4 rounded-[20px] bg-white p-5 lg:flex-[200_1_0%]">
          <span className={`self-start rounded-pill px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.08em] ${TAG_STYLE[0]}`}>{data.levels[0].tag}</span>
          <p className="m-0 text-[13px] leading-[19px] text-body">{data.levels[0].blurb}</p>
          <div className="flex flex-col gap-3 rounded-[10px] border border-rule-strong p-3 text-[12px] leading-4">
            <div className="flex flex-col gap-1"><span className="text-muted">{s.label}</span><b className="font-bold text-ink">{s.lastName}</b></div>
            <div className="flex flex-col gap-1"><span className="text-muted">{s.textField}</span><span className="text-ink">{s.fields[0].value}</span></div>
            <div className="flex flex-col gap-1">
              <span className="text-muted">Button</span>
              <span className={`inline-flex items-center gap-1 self-start rounded-[8px] border border-[#0d5c63] px-3 py-1.5 font-bold ${TEAL}`}>{s.button}</span>
            </div>
          </div>
          {practice(data.levels[0].practice)}
        </div>
        <ArrowRight />
        {/* Molecule */}
        <div className="flex min-w-0 flex-col gap-4 rounded-[20px] bg-white p-5 lg:flex-[180_1_0%]">
          <span className={`self-start rounded-pill px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.08em] ${TAG_STYLE[1]}`}>{data.levels[1].tag}</span>
          <p className="m-0 text-[13px] leading-[19px] text-body">{data.levels[1].blurb}</p>
          <div className="flex flex-col gap-3 rounded-[10px] bg-[#f4f2ee] p-3 text-[12px] leading-4">
            <div className="flex flex-col gap-1 rounded-[8px] border-2 border-dashed border-[#0d5c63] px-3 py-2">
              <b className="font-bold text-ink">{s.lastName}</b>
              <span className="text-ink">{s.fields[0].value}</span>
            </div>
            <span className="text-muted">{s.readOnly}</span>
          </div>
          {practice(data.levels[1].practice)}
        </div>
        <ArrowRight />
        {/* Organism */}
        <div className="flex min-w-0 flex-col gap-4 rounded-[20px] bg-white p-5 lg:flex-[394_1_0%]">
          <span className={`self-start rounded-pill px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.08em] ${TAG_STYLE[2]}`}>{data.levels[2].tag}</span>
          <p className="m-0 text-[13px] leading-[19px] text-body">{data.levels[2].blurb}</p>
          <div className="flex flex-col gap-3 rounded-[10px] border border-rule-strong p-4 text-[12px] leading-4">
            <div className="flex items-start justify-between gap-3">
              <b className={`font-display text-[15px] font-bold ${TEAL}`}>{s.title}</b>
              <span className={`inline-flex shrink-0 items-center rounded-[8px] border border-[#0d5c63] px-3 py-1.5 font-bold ${TEAL}`}>{s.button}</span>
            </div>
            <p className="m-0 text-[10px] italic leading-[14px] text-muted">{s.notice}</p>
            <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {s.fields.map((f) => (
                <div key={f.label} className="flex flex-col gap-0.5">
                  <dt className="font-bold text-ink">{f.label}</dt>
                  <dd className="m-0 text-body">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="m-0 text-[12px] leading-4 text-muted">{s.cardNote}</p>
          {practice(data.levels[2].practice)}
        </div>
      </div>
      <p className="m-0 rounded-pill border border-accent/40 bg-[#fff4e6] px-5 py-3 text-[14px] leading-5 text-ink">{data.next}</p>
    </div>
  );
}

const ICON_PATHS: Record<NonNullable<CaseFigma["accessibility"]>["principles"][number]["icon"], ReactNode> = {
  contrast: (
    <>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 4a8 8 0 010 16z" fill="currentColor" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" fill="currentColor" />
      <path d="M12 11v5M12 8h.01" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" fill="currentColor" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" fill="#fff" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" fill="currentColor" />
      <circle cx="12" cy="12" r="3" fill="#fff" />
    </>
  ),
  type: <path d="M3 6h10M8 6v12M13 11h8M17 11v7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />,
  pencil: <path d="M16 4l4 4L8 20H4v-4L16 4z" fill="currentColor" />,
  person: (
    <>
      <circle cx="12" cy="5" r="2.2" fill="currentColor" />
      <path d="M5 9h14M12 9v5m0 0l-3 6m3-6l3 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2.5" fill="currentColor" />
      <path d="M9 12h6M9 16h6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
};

export default function FigmaCase({
  study,
  copy,
}: {
  study: CaseStudy;
  copy: Dictionary["caseStudy"];
}) {
  const f = study.figma;
  if (!f) return null;
  const fig = copy.fig;
  const nav = figmaSections(copy, f);
  const ds = f.designSystem;
  const acc = f.accessibility;

  return (
    <div className="flex flex-col gap-[clamp(48px,6vw,88px)]">
      {/* Hero */}
      <header className="flex flex-col gap-10 lg:gap-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-14">
          <h1 className="m-0 font-display text-[clamp(40px,4.5vw,58px)] font-medium leading-[1.0] tracking-[-0.01em] text-ink text-balance [overflow-wrap:anywhere] [hyphens:auto]">
            {study.title}
          </h1>
          <p className="m-0 font-display text-[18px] font-medium leading-[27px] text-body lg:pt-2 lg:text-[22px] lg:leading-[29px]">{f.lead}</p>
        </div>
        <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-rule-strong pt-6 lg:grid-cols-4">
          {f.meta.map((m) => (
            <div key={m.label} className="flex min-w-0 flex-col gap-2">
              <dt className={LABEL}>{m.label}</dt>
              <dd className="m-0 [overflow-wrap:anywhere] [hyphens:auto] text-[15px] leading-5 text-ink lg:text-[16px]">
                {m.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        {f.deviceMockup ? (
          // Laptop and iPhone mock-up with the real screens placed inside. On a
          // phone the two devices are shown one under the other instead, so
          // the screens stay readable.
          <figure className="m-0">
            <ScrollingScreen
              className="hidden w-full sm:block"
              frameSrc={`/case/${f.deviceMockup.prefix}-hero-frame.webp`}
              frameWidth={2270}
              frameHeight={1170}
              screen={{ left: 7.753, top: 5.47, width: 65.11, height: 80.51 }}
              screenSrc={`/case/${f.deviceMockup.prefix}-hero-scroll.webp`}
              screenWidth={f.deviceMockup.scrollWidth}
              screenHeight={f.deviceMockup.scrollHeight}
              browserUrl={f.deviceMockup.browserUrl}
              alt={f.heroImage.alt}
              sizes="(min-width: 1280px) 1166px, 92vw"
              priority
            />
            <div className="flex flex-col items-center gap-6 sm:hidden">
              <ScrollingScreen
                className="w-full"
                frameSrc="/case/edu-hero-laptop-frame.webp"
                frameWidth={1834}
                frameHeight={1170}
                screen={{ left: 10.69, top: 4.62, width: 80.59, height: 80.51 }}
                screenSrc={`/case/${f.deviceMockup.prefix}-hero-scroll.webp`}
                screenWidth={f.deviceMockup.scrollWidth}
                screenHeight={f.deviceMockup.scrollHeight}
              browserUrl={f.deviceMockup.browserUrl}
                alt={f.heroImage.alt}
                sizes="92vw"
                priority
              />
              <Image
                src={`/case/${f.deviceMockup.prefix}-hero-iphone.webp`}
                alt=""
                width={444}
                height={850}
                priority
                quality={90}
                sizes="52vw"
                className="h-auto w-[52%]"
              />
            </div>
          </figure>
        ) : (
          !f.heroVideo && (
            <figure className="m-0">
              <Image
                src={f.heroImage.src}
                alt={f.heroImage.alt}
                width={f.heroImage.width}
                height={f.heroImage.height}
                priority
                quality={90}
                sizes="(min-width: 1280px) 1166px, 92vw"
                className="h-auto w-full"
              />
            </figure>
          )
        )}
        {f.heroVideo && <HeroVideo video={f.heroVideo} playLabel={fig.playDemo} videoLabel={fig.videoLabel} />}
        <section aria-labelledby="glance-h" className="flex flex-col gap-4">
          <h2 id="glance-h" className={LABEL}>
            {fig.atGlance}
          </h2>
          <ul className={`m-0 grid list-none grid-cols-1 gap-4 p-0 lg:gap-5 ${f.glance.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
            {f.glance.map((g) => (
              <li key={g.label} className={`${CARD} flex flex-col gap-3 p-6`}>
                {BAR}
                <p className={LABEL}>{g.label}</p>
                <p className="m-0 text-[16px] leading-6 text-body lg:text-[17px] lg:leading-[26px]">{g.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </header>

      <div className="grid grid-cols-1 gap-x-0 lg:grid-cols-[240px_minmax(0,1fr)]">
        <FigmaNav items={nav} title={fig.pageNav} />
        <div className="flex min-w-0 flex-col gap-[clamp(48px,6vw,88px)]">
          {/* 01 Situation */}
          <Section id="situation" heading={f.situation.heading}>
            <div className="mt-4 flex flex-col gap-4">
              <p className={LEAD}>{f.situation.lead}</p>
              <p className={BODY}>{f.situation.text}</p>
            </div>
            <div className="mt-8">
              <FigmaAccordion rows={f.situation.rows} openAll={fig.openAll} closeAll={fig.closeAll} />
            </div>
          </Section>

          {/* 02 Vision */}
          <Section id="vision" heading={f.vision.heading} icon={{ src: "/case/fig-lightbulb.svg", width: 62, height: 67 }}>
            <p className={`${LEAD} mt-4 max-w-[760px]`}>{f.vision.lead}</p>
            <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2">
              {f.vision.cards.map((c) => (
                <li key={c.label} className={`${CARD} flex flex-col gap-3 p-6`}>
                  {BAR}
                  <p className={LABEL}>{c.label}</p>
                  <p className="m-0 text-[16px] leading-6 text-body">{c.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          {/* 03 Progress */}
          <Section id="progress" heading={f.progress.heading}>
            <p className={`${LEAD} mt-4 max-w-[800px]`}>{f.progress.lead}</p>
            <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2">
              {f.progress.info.map((c) => (
                <li key={c.label} className={`${CARD} flex flex-col gap-3 p-6`}>
                  <p className={LABEL}>{c.label}</p>
                  <p className="m-0 text-[16px] leading-6 text-ink">{c.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-col gap-[clamp(48px,5vw,72px)]">
              {f.progress.steps.map((step) => (
                <Step key={step.title} step={step} copy={copy} />
              ))}
            </div>
          </Section>

          {/* 04 Design system, short form */}
          {f.toolShift && (
            <Section id="design-system" heading={f.toolShift.heading}>
              <p className={`${LEAD} mt-4`}>{f.toolShift.lead}</p>
              <div className="mt-4 flex flex-col gap-4">
                {f.toolShift.paragraphs.map((p) => (
                  <p key={p} className={BODY}>
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-10 flex flex-col gap-4">
                <p className={LABEL}>{f.toolShift.label}</p>
                <ul className="m-0 flex list-none flex-wrap items-center gap-3 p-0">
                  {f.toolShift.from.map((tool) => (
                    <li key={tool} className="rounded-pill border border-rule-strong bg-white px-5 py-2.5 font-display text-[15px] font-bold text-muted line-through decoration-2">
                      {tool}
                    </li>
                  ))}
                  <li aria-hidden="true" className="px-1 text-[20px] text-accent-dark">
                    →
                  </li>
                  <li className="rounded-pill bg-accent px-5 py-2.5 font-display text-[15px] font-bold text-ink">{f.toolShift.to}</li>
                </ul>
              </div>
            </Section>
          )}

          {/* 04 Design system */}
          {ds && (
            <Section id="design-system" heading={ds.heading}>
            <p className={`${LEAD} mt-4`}>{ds.lead}</p>
            <div className="mt-4 flex flex-col gap-4">
              {ds.paragraphs.map((p) => (
                <p key={p} className={BODY}>
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-4">
              <p className={LABEL}>{ds.flowLabel}</p>
              <ol className="m-0 flex list-none flex-col gap-4 p-0 lg:flex-row lg:items-stretch lg:gap-3">
                {ds.flow.map((item, i, all) => {
                  const last = i === all.length - 1;
                  return (
                    <li key={item.title} className="flex min-w-0 flex-col gap-3 lg:flex-1 lg:flex-row lg:items-stretch">
                      <div className={`flex w-full flex-1 flex-col gap-3 rounded-[24px] p-5 ${last ? "bg-ink" : "border border-rule-strong bg-white"}`}>
                        <span aria-hidden="true" className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent font-display text-[13px] font-bold text-ink">
                          {last ? "✓" : i + 1}
                        </span>
                        <h3 className={`m-0 font-display text-[22px] font-bold leading-[27px] ${last ? "text-white" : "text-ink"}`}>{item.title}</h3>
                        <p className={`m-0 text-[15px] leading-[26px] ${last ? "text-[#ffc98a]" : "text-body"}`}>{item.body}</p>
                      </div>
                      {!last && <ArrowRight />}
                    </li>
                  );
                })}
              </ol>
              <p className="m-0 inline-flex items-center gap-3 self-start rounded-pill border border-accent/40 bg-[#fff4e6] px-5 py-3 text-[15px] leading-5 text-ink">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#FC890C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <path d="M15 9a6 6 0 11-2-4.5M15 2v3.5h-3.5" />
                </svg>
                {ds.loop}
              </p>
            </div>
            <div className="mt-10">
              <AtomicBlock data={ds.atomic} />
            </div>
            <div className="mt-10 flex flex-col gap-4">
              <p className={LABEL}>{ds.readMore.label}</p>
              <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
                {ds.readMore.links.map((link) => {
                  const inner = (
                    <>
                      <span className="flex items-start justify-between gap-3">
                        <span className={LABEL}>{link.kind}</span>
                        <span aria-hidden="true" className="font-display text-[18px] font-bold leading-none text-accent">
                          ↗
                        </span>
                      </span>
                      <span className="font-display text-[22px] font-medium leading-[27px] text-ink">{link.title}</span>
                      <span className="mt-auto text-[13px] leading-4 text-muted">{link.display}</span>
                    </>
                  );
                  const cls = `${CARD} flex h-full min-h-[157px] flex-col gap-3 p-6 outline-none transition-shadow hover:shadow-[0_8px_28px_rgba(164,91,11,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`;
                  return (
                    <li key={link.href}>
                      {link.href.startsWith("/") ? (
                        <Link href={link.href} className={cls}>
                          {inner}
                        </Link>
                      ) : (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
                          {inner}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Section>
          )}

          {/* 05 Accessibility */}
          {acc && (
            <Section id="accessibility" heading={acc.heading}>
            <p className={`${LEAD} mt-4`}>{acc.lead}</p>
            <div className="mt-4 flex flex-col gap-4">
              {acc.paragraphs.map((p) => (
                <p key={p} className={BODY}>
                  {p}
                </p>
              ))}
            </div>
            <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {acc.principles.map((p) => (
                <li key={p.title} className={`${CARD} flex flex-col gap-3 p-5`}>
                  <span aria-hidden="true" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#fff1df] text-accent">
                    <svg width="22" height="22" viewBox="0 0 24 24">
                      {ICON_PATHS[p.icon]}
                    </svg>
                  </span>
                  <h3 className="m-0 font-display text-[18px] font-bold leading-[27px] text-ink">{p.title}</h3>
                  <p className="m-0 text-[14px] leading-5 text-body">{p.body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-4 rounded-[28px] border border-accent/40 bg-[#fff4e6] px-6 py-5">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FC890C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mt-5 shrink-0">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              <div className="flex flex-col gap-1">
                <p className={LABEL}>{acc.resultLabel}</p>
                <p className="m-0 font-display text-[18px] font-bold leading-[27px] text-ink lg:text-[22px] lg:leading-[28px]">{acc.result}</p>
              </div>
            </div>
          </Section>
          )}

          {/* 06 Outcome */}
          <Section id="outcome" heading={f.outcome.heading} icon={{ src: "/case/fig-diamond.svg", width: 62, height: 67 }}>
            <p className={`${LEAD} mt-4`}>{f.outcome.lead}</p>
            <p className={`${BODY} mt-4`}>{f.outcome.text}</p>
            <ul className={`m-0 mt-10 grid list-none grid-cols-1 gap-8 p-0 text-center ${f.outcome.results.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
              {f.outcome.results.map((r) => (
                <li key={r.label} className="flex flex-col items-center gap-3">
                  {r.work && (
                    <>
                      <span className="rounded-pill border border-rule-strong bg-white px-4 py-1.5 font-display text-[12px] font-bold uppercase tracking-[0.06em] text-ink">{r.work}</span>
                      <span aria-hidden="true" className="text-[18px] text-accent-dark">↓</span>
                      <span className="max-w-[260px] text-[15px] leading-[22px] text-body">{r.enabled}</span>
                      <span aria-hidden="true" className="text-[18px] text-accent-dark">↓</span>
                    </>
                  )}
                  <span className="font-display text-[40px] font-bold leading-[42px] text-ink">{r.value}</span>
                  <span className="max-w-[240px] text-[14px] leading-5 text-body">{r.label}</span>
                </li>
              ))}
            </ul>
            {f.outcome.quote && (
            <figure className="m-0 mt-10 flex flex-col gap-3 rounded-[28px] border border-rule-strong bg-white px-6 py-7 lg:px-10">
              <blockquote className="m-0 font-serif text-[24px] leading-[34px] text-ink lg:text-[32px] lg:leading-[42px]">{f.outcome.quote}</blockquote>
              <figcaption className={LABEL}>{f.outcome.quoteSource}</figcaption>
            </figure>
            )}
            <ul className={`m-0 mt-10 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 lg:gap-5 ${f.outcome.impact.length === 3 || f.outcome.impact.length === 6 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {f.outcome.impact.map((c) => (
                <li key={c.title} className="flex flex-col gap-3">
                  {BAR}
                  <h3 className="m-0 font-display text-[20px] font-bold leading-[27px] text-ink">{c.title}</h3>
                  <p className="m-0 text-[14px] leading-5 text-body">{c.body}</p>
                </li>
              ))}
            </ul>
          </Section>

          {/* 07 Learnings */}
          <Section id="learnings" heading={f.learnings.heading}>
            <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-x-5 gap-y-10 p-0 md:grid-cols-2">
              {f.learnings.items.map((item) => (
                <li key={item.title} className="flex flex-col gap-3 border-t border-ink pt-6">
                  <h3 className="m-0 font-display text-[22px] font-medium leading-[27px] text-ink">{item.title}</h3>
                  <p className="m-0 text-[15px] leading-5 text-body">{item.body}</p>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </div>
  );
}
