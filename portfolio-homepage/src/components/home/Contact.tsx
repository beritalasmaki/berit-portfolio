import LogoMark from "./LogoMark";
import NameRole from "./NameRole";
import SectionDivider from "./SectionDivider";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries";

function Envelope() {
  return (
    <svg viewBox="0 0 119 103" aria-hidden="true" className="h-auto w-[95px] lg:w-[119px]" fill="none" stroke="#FC890C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="15" y="20" width="90" height="62" rx="8" />
      <path d="M17 24 L60 56 L103 24" />
      <path d="M17 80 L46 52 M103 80 L74 52" />
    </svg>
  );
}

/** Contact block and the page footer (Figma "Section / CONTACT"). */
export default function Contact({
  copy,
  role,
  name,
}: {
  copy: Dictionary["contactHome"];
  role: string;
  name: string;
}) {
  const year = new Date().getFullYear();
  const btn =
    "inline-flex min-h-12 w-full items-center justify-center gap-[10px] rounded-full border-[1.5px] px-[22px] py-4 font-mono-label text-[13px] leading-4 tracking-[0.1em] text-ink transition-transform duration-300 hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:px-[26px]";
  return (
    <section id="contact" aria-labelledby="contact-heading" className="flex flex-col gap-7 lg:gap-10">
      <SectionDivider />
      <div className="flex flex-col gap-7 pb-6 pt-10 lg:flex-row lg:items-center lg:gap-9">
        <div className="flex flex-col gap-[14px] lg:flex-row lg:items-center lg:gap-9">
          <div className="lg:pt-[33px]"><Envelope /></div>
          <div className="flex flex-col gap-[14px] lg:max-w-[677px]">
            <h2
              id="contact-heading"
              className="m-0 font-display font-bold text-ink text-[32px] leading-[38px] tracking-[-0.03em] lg:text-[clamp(32px,2.92vw,42px)] lg:leading-[48px] lg:tracking-[-0.036em]"
            >
              <span className="lg:block">{copy.heading[0]}</span>{copy.heading[1] && " "}{copy.heading[1] && <span className="lg:block">{copy.heading[1]}</span>}
            </h2>
            <p className="m-0 text-[18px] leading-[29px] text-body lg:font-bold">{copy.lead}</p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-3 lg:ml-auto lg:w-[298px] lg:shrink-0 lg:self-start lg:pt-4">
          <a href={`mailto:${site.email}`} className={`${btn} border-[#ffd3a1] bg-[#ffb566]`}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="#222" strokeWidth="1.6" strokeLinejoin="round">
              <rect x="2" y="3.5" width="14" height="11" rx="2" />
              <path d="M2.5 5 L9 10 L15.5 5" />
            </svg>
            <span className="normal-case tracking-[0.04em] sm:tracking-[0.1em]">{site.email}</span>
          </a>
          <a
            href={site.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            data-sound="social"
            className={`${btn} border-rule-strong bg-white lg:w-[145px]`}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="#222">
              <path d="M1 4.8h2.5V13H1zM2.25 1a1.45 1.45 0 110 2.9 1.45 1.45 0 010-2.9zM5.3 4.8h2.4v1.1c.4-.7 1.2-1.3 2.5-1.3 2.4 0 2.8 1.6 2.8 3.6V13h-2.5V8.9c0-1 0-2.1-1.3-2.1s-1.5 1-1.5 2V13H5.3z" />
            </svg>
            {copy.linkedin}
            <span className="sr-only"> {copy.opensNewTab}</span>
          </a>
        </div>
      </div>

      <footer className="flex flex-col gap-[18px] pt-4 lg:flex-row lg:items-end lg:justify-between lg:gap-0">
        <div className="flex items-center gap-[14px] lg:gap-[17px]">
          <LogoMark className="h-[50px] w-[78px] lg:h-[59px] lg:w-[92px]" />
          <div className="leading-none" style={{ color: "#20170D" }}>
            <NameRole
              name={name}
              role={role}
              nameClass="font-display font-bold text-[14px] leading-5 tracking-[0.06em] lg:text-[17px] lg:leading-6"
              roleClass={["text-[9px] leading-[12px] lg:text-[10.5px]", "text-[7.6px] leading-[12px] lg:text-[8.8px]"]}
            />
          </div>
        </div>
        <p className="m-0 font-mono-label text-[11px] leading-[14px] tracking-[0.08em] text-muted">
          {copy.copyright.replace("{year}", String(year))}
        </p>
      </footer>
    </section>
  );
}
