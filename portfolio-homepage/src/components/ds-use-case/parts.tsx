import Image from "next/image";
import type { ReactNode } from "react";

/* Small building blocks shared by the design system use case page. The page
 * has its own layout (it is not one of the case-study stories), but it keeps
 * to the same type scale and tokens as the rest of the site. */

export const PARA = "m-0 max-w-[800px] text-[16px] leading-[26px] text-body text-pretty lg:text-[17px]";

export function Section({
  id,
  title,
  lead,
  intro,
  children,
}: {
  id: string;
  title: string;
  lead: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="flex scroll-mt-24 flex-col gap-8 border-t border-dashed border-rule-strong pt-11">
      <div className="flex flex-col gap-4">
        <h2 id={`${id}-heading`} className="m-0 font-display text-[32px] font-medium leading-[38px] text-ink text-balance lg:text-[40px] lg:leading-[42px]">
          {title}
        </h2>
        <p className="m-0 max-w-[800px] font-display text-[19px] font-bold leading-[26px] text-ink text-balance lg:text-[22px] lg:leading-[28px]">{lead}</p>
        {intro && <p className={PARA}>{intro}</p>}
      </div>
      {children}
    </section>
  );
}

export function Card({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 rounded-[28px] border border-rule-strong bg-white/85 p-6 shadow-[0_4px_20px_rgba(34,34,34,0.04)] ${className}`}>
      <span aria-hidden="true" className="block h-1 w-7 rounded-[2px] bg-accent" />
      <h3 className="m-0 font-display text-[18px] font-bold leading-[23px] text-ink">{title}</h3>
      <p className="m-0 text-[16px] leading-6 text-body text-pretty">{children}</p>
    </div>
  );
}

export function CardGrid({ cols, children }: { cols: 2 | 3; children: ReactNode }) {
  return (
    <div className={`grid grid-cols-1 gap-grid-gap sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>{children}</div>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="mt-1 block rounded-chrome bg-ink px-4 py-3 font-mono text-[13px] leading-snug text-white [overflow-wrap:anywhere]">
      {children}
    </code>
  );
}

export function Figure({
  src,
  width,
  height,
  alt,
  caption,
  sizes,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  sizes: string;
}) {
  return (
    <figure className="m-0 flex flex-col gap-3">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className="h-auto w-full rounded-frame border border-rule-strong shadow-frame"
      />
      <figcaption className="text-body-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

export function Arrow() {
  return (
    <span aria-hidden="true" className="self-center text-accent-dark">
      ↓
    </span>
  );
}

const tone = {
  blue: "border-[#c9d6ec] bg-[#e8eef8]",
  yellow: "border-[#f0dc9f] bg-[#fdf3d2]",
  neutral: "border-rule-strong bg-white",
} as const;

function PartBox({ title, text, kind }: { title: string; text: string; kind: keyof typeof tone }) {
  return (
    <li className={`m-0 flex flex-col gap-1 rounded-card border p-5 ${tone[kind]}`}>
      <span className="text-body-em font-bold text-ink">{title}</span>
      <span className="text-body-sm text-body">{text}</span>
    </li>
  );
}

/** Tokens at the top, four parts that build on them, then the applications. */
export function PartsDiagram() {
  return (
    <div className="flex flex-col gap-4 rounded-card border border-accent/40 bg-cream/60 p-pane-pad">
      <ul className="m-0 mx-auto flex w-full max-w-md list-none flex-col p-0">
        <PartBox kind="blue" title="Design tokens" text="Colours, typography, spacing, radius, shadows and more" />
      </ul>
      <Arrow />
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
        <PartBox kind="yellow" title="Guidelines" text="Principles, rules and recommendations" />
        <PartBox kind="blue" title="UI kit (Figma)" text="Components, templates and resources" />
        <PartBox kind="blue" title="Reference site" text="Guides, documentation and examples" />
        <PartBox kind="blue" title="Component library (code)" text="Ready-to-use components in code" />
      </ul>
      <Arrow />
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3">
        <PartBox kind="neutral" title="Application 1" text="Mobile, desktop, system and so on" />
        <PartBox kind="neutral" title="Application 2" text="Mobile, desktop, system and so on" />
        <PartBox kind="neutral" title="Website" text="Public and internal sites" />
      </ul>
    </div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="inline-flex items-center gap-1.5 text-body-sm font-semibold text-ink">
        {label}
        <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-pill border border-accent text-[10px] text-accent-dark">
          i
        </span>
      </span>
      <span className="rounded-chrome border border-rule-strong bg-white px-3 py-2 text-body-sm text-muted">{placeholder}</span>
    </div>
  );
}

/** "One change, everywhere": the Label atom gains an info icon and every
 * molecule that uses it follows. Drawn, not screenshotted, so it stays crisp. */
export function LabelExample() {
  return (
    <div className="flex flex-col gap-5 rounded-card border border-rule bg-white p-card-pad">
      <p className="m-0 font-mono-label text-mono-label uppercase text-accent-dark">One change, everywhere</p>
      <p className="m-0 text-body-sm text-body text-pretty">
        A text field label needed an extra element: an info icon. I added it once, to the Label atom. It then appeared in
        every component that uses a label, text fields and dropdowns included.
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-3 rounded-frame bg-panel p-4">
          <p className="m-0 font-mono-label text-mono-label uppercase text-muted">Atom · Label</p>
          <p className="m-0 text-body-sm text-muted">Before</p>
          <span className="text-body-sm font-semibold text-ink">Full name *</span>
          <p className="m-0 text-body-sm text-muted">After</p>
          <span className="inline-flex items-center gap-1.5 text-body-sm font-semibold text-ink">
            Full name *
            <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-pill border border-accent text-[10px] text-accent-dark">
              i
            </span>
          </span>
        </div>
        <div className="flex flex-col gap-3 rounded-frame bg-panel p-4">
          <p className="m-0 font-mono-label text-mono-label uppercase text-muted">Molecule · Text field</p>
          <Field label="Full name *" placeholder="Type here…" />
        </div>
        <div className="flex flex-col gap-3 rounded-frame bg-panel p-4">
          <p className="m-0 font-mono-label text-mono-label uppercase text-muted">Molecule · Dropdown</p>
          <Field label="Country *" placeholder="Choose…" />
        </div>
      </div>
    </div>
  );
}

const tiers = [
  { name: "Atoms", short: "The smallest parts", items: "Icons, buttons, tags, form controls" },
  { name: "Molecules", short: "Atoms together", items: "Form fields, links, tabs and breadcrumbs, date picker, notifications, form progress" },
  { name: "Organisms", short: "Larger sections", items: "Navigation, cards, table, forms" },
  { name: "Templates", short: "Page layouts without content", items: "Dashboard, form page" },
];

export function AtomicTiers() {
  return (
    <ol className="m-0 grid list-none grid-cols-1 gap-grid-gap p-0 sm:grid-cols-2 lg:grid-cols-4">
      {tiers.map((tier, i) => (
        <li key={tier.name} className="flex flex-col gap-2 rounded-card border border-rule bg-white p-5">
          <span className="font-mono-label text-mono-label uppercase text-accent-dark">
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")} · </span>
            {tier.name}
          </span>
          <span className="text-body-em font-bold text-ink">{tier.short}</span>
          <span className="text-body-sm text-body text-pretty">{tier.items}</span>
        </li>
      ))}
    </ol>
  );
}

export function LadderPills({ steps }: { steps: string[] }) {
  return (
    <ol className="m-0 flex list-none flex-wrap gap-3 p-0">
      {steps.map((step, i) => (
        <li
          key={step}
          className={`rounded-pill border px-4 py-2 text-body-sm font-semibold text-ink ${
            i === 0 ? "border-accent bg-[#fdbe6e]" : "border-rule-strong bg-white"
          }`}
        >
          <span aria-hidden="true" className="mr-2 text-muted">
            {i + 1}
          </span>
          {step}
        </li>
      ))}
    </ol>
  );
}

type Brand = {
  name: string;
  color: string;
  hex: string;
  radius: string;
  space: string;
  maps: string;
  variants: string;
  accent: string;
};

const brands: Brand[] = [
  { name: "Aurora", color: "coral.600", hex: "#E2603F", radius: "24 px", space: "16 px", maps: "action.primary → coral.600", variants: "All variants", accent: "#E2603F" },
  { name: "Birch", color: "amber.700", hex: "#B45309", radius: "6 px", space: "12 px", maps: "action.primary → amber.700", variants: "All variants", accent: "#B45309" },
  { name: "Plum", color: "berry.600", hex: "#9B3A5A", radius: "12 px", space: "16 px", maps: "action.primary → berry.600", variants: "No destructive variant", accent: "#9B3A5A" },
];

/** One shared core (components and semantic tokens), three brands that point
 * the same names at their own raw values. Brands and values are fictional. */
export function MultiBrandDiagram() {
  return (
    <div className="flex flex-col gap-4 rounded-card border border-rule bg-cream/60 p-pane-pad">
      <p className="m-0 font-mono-label text-mono-label uppercase text-accent-dark">
        Shared by every brand: same names, same components
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <PartBox kind="blue" title="Components" text="Button, Field, Card" />
        <PartBox kind="blue" title="Semantic tokens" text="color.action.primary, radius.control" />
      </div>
      <p className="m-0 text-center text-body-sm text-muted">
        <span aria-hidden="true">↓ </span>each brand points the same names at its own raw values
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {brands.map((b) => (
          <div key={b.name} className="flex flex-col gap-3 rounded-card border border-rule bg-white p-5">
            <p className="m-0 font-mono-label text-mono-label uppercase text-ink">{b.name}</p>
            <p className="m-0 text-body-sm text-muted">Own primitives (raw values)</p>
            <dl className="m-0 grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 font-mono text-[13px] text-ink">
              <dt className="flex items-center gap-2">
                <span aria-hidden="true" className="h-3 w-3 rounded-pill" style={{ background: b.hex }} />
                {b.color}
              </dt>
              <dd className="m-0 text-right text-body">{b.hex}</dd>
              <dt>radius.md</dt>
              <dd className="m-0 text-right text-body">{b.radius}</dd>
              <dt>space.4</dt>
              <dd className="m-0 text-right text-body">{b.space}</dd>
            </dl>
            <p className="m-0 font-mono text-[13px] text-body">{b.maps}</p>
            <div className="mt-auto flex items-center gap-3 pt-2">
              <span
                className="inline-block px-4 py-2 text-body-sm font-semibold text-white"
                style={{ background: b.accent, borderRadius: b.radius.replace(" px", "px") }}
              >
                Continue
              </span>
              <span className="text-body-sm text-muted">{b.variants}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResolutionOrder() {
  const layers = ["Core", "Brand", "Theme", "Context"];
  return (
    <div className="flex flex-col gap-4">
      <p className="m-0 text-body-sm text-muted">Every property is resolved in this same order, the last layer that defines it wins</p>
      <ol className="m-0 flex list-none flex-col gap-2 p-0 sm:flex-row sm:items-center">
        {layers.map((layer, i) => (
          <li key={layer} className="flex items-center gap-2 sm:flex-1">
            <span className="flex-1 rounded-pill border border-rule-strong bg-white px-4 py-2 text-center text-body-sm font-semibold text-ink">
              {layer}
            </span>
            {i < layers.length - 1 && (
              <span aria-hidden="true" className="text-accent-dark">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className={PARA}>
        Example, button colour: Core orange → Brand Birch amber.700 → Theme dark lighter amber → Context high contrast
        stronger. Theme means light or dark. Context means contrast, zoom, viewport and platform. Brands and values are
        fictional.
      </p>
    </div>
  );
}
