import type { Dictionary } from "@/i18n/dictionaries";

/** The numbers: three across on desktop, two columns on mobile (Figma "Proof stats"). */
export default function Stats({ copy }: { copy: Dictionary["hero"] }) {
  return (
    <section aria-label={copy.statsLabel} className="intro-stage" style={{ "--stage-delay": ".7s" } as React.CSSProperties}>
      <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-6 p-0 pt-6 lg:grid-cols-3 lg:gap-8">
        {copy.stats.map((stat) => (
          <li key={stat.label} className="flex flex-col gap-1">
            <span className="font-display text-[32px] font-bold leading-[38px] tracking-[-0.01em] text-ink lg:text-[52px] lg:leading-[58px] lg:tracking-[-0.015em]">{stat.value}</span>
            <span className="font-display text-[11px] font-bold uppercase leading-[14px] tracking-[0.08em] text-accent-dark">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
