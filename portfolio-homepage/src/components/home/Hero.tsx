import Image from "next/image";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries";
import HeroAnimation from "./HeroAnimation";
import Stats from "./Stats";

const pill =
  "inline-flex min-h-11 items-center gap-[0.5em] whitespace-nowrap rounded-pill border-[1.5px] border-rule-strong bg-white px-[0.9em] font-display font-bold uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink focus-visible:border-ink";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[1.25em] w-[1.25em] shrink-0" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z" />
    </svg>
  );
}
function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[1.25em] w-[1.25em] shrink-0" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[1.25em] w-[1.25em] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

/**
 * Hero: greeting (the page's h1), who I am, three links, and the drawing.
 * Figma "Overview row": text column 560px, drawing 500x500, 72px apart.
 * Below `lg` the drawing sits above the text, like the intro prototype.
 */
export default function Hero({ copy }: { copy: Dictionary["hero"] }) {
  // "Moi!" first, and the name a moment later.
  const [hello, ...name] = copy.greeting.split(" ");
  const links = [
    { href: site.linkedinUrl, label: copy.links.linkedin, icon: <LinkedInIcon />, external: true },
    { href: site.githubUrl, label: copy.links.github, icon: <GithubIcon />, external: true },
    { href: `mailto:${site.email}`, label: copy.links.email, icon: <MailIcon />, external: false },
  ];
  // The three links stay on one line: on a narrow screen their size shrinks
  // with the column (cqi), by the length of the labels, up to the usual 11px;
  // the padding, gap and icons are in em so they shrink along.
  const chars = links.reduce((n, l) => n + l.label.length, 0);
  const linkSize = `min(11px, calc(100cqi / ${(0.74 * chars + 12.2).toFixed(2)}))`;
  return (
    <section aria-labelledby="hero-heading" className="grid items-center gap-8 lg:grid-cols-[minmax(0,560px)_minmax(0,500px)] lg:gap-[72px]">
      <div className="order-2 flex flex-col gap-6 [container-type:inline-size] lg:order-1">
        {/* The photo is decorative here: the heading already says who it is. */}
        {/* Pops in like a speech bubble, then floats like a balloon (globals.css). */}
        <h1 id="hero-heading" className="hero-greeting m-0 w-fit font-display text-[21px] font-semibold leading-[27px] tracking-[0.02em] text-ink">
          <span className="hero-greeting-float flex items-center gap-2">
            <Image src="/photo.png" alt="" width={34} height={34} className="h-[34px] w-[34px] shrink-0 object-contain" />
            <span>
              {hello} <span className="hero-greeting-name inline-block">{name.join(" ")}</span>
            </span>
          </span>
        </h1>
        <p className="m-0 text-[16px] leading-[26px] text-body lg:text-[17px] lg:font-semibold lg:leading-[27px]">{copy.lead}</p>
        <Stats copy={copy} compact />
        <ul aria-label={copy.links.label} className="m-0 flex list-none flex-nowrap gap-[0.6em] p-0 text-[length:var(--link-size)]" style={{ "--link-size": linkSize } as React.CSSProperties}>
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={pill}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {link.icon}
                {link.label}
                {link.external && <span className="sr-only"> {copy.links.opensNewTab}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="order-1 lg:order-2">
        <HeroAnimation copy={copy.animation} />
      </div>
    </section>
  );
}
