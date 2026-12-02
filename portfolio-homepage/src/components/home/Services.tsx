import type { Dictionary } from "@/i18n/dictionaries";

/**
 * "What I do": three short columns on desktop, three white cards on mobile
 * (Figma "What I do list" / "What I do exactly").
 */
export default function Services({ copy }: { copy: Dictionary["hero"] }) {
  return (
    <section aria-label={copy.servicesLabel} className="intro-stage flex flex-col gap-7 lg:gap-0" style={{ "--stage-delay": ".6s" } as React.CSSProperties}>
      <p className="m-0 font-display text-[11px] font-bold uppercase leading-[14px] tracking-[0.08em] text-muted lg:hidden" aria-hidden="true">
        {copy.servicesLabel}
      </p>
      <ul className="m-0 flex list-none flex-col gap-[18px] p-0 lg:grid lg:grid-cols-3 lg:gap-10">
        {copy.services.map((service) => (
          <li
            key={service.title}
            className="flex flex-col gap-[10px] rounded-[28px] border border-rule-strong bg-white px-[22px] pb-6 pt-[22px] lg:gap-[6px] lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:pt-5"
          >
            <span aria-hidden="true" className="mb-[6px] block h-1 w-7 rounded-[2px] bg-accent lg:hidden" />
            {service.eyebrow && (
              <p className="m-0 font-display text-[11px] font-bold uppercase leading-[14px] tracking-[0.08em] text-muted lg:text-accent-dark">{service.eyebrow}</p>
            )}
            <h2 className="m-0 font-display text-[21px] font-bold leading-[27px] tracking-[-0.01em] text-ink">{service.title}</h2>
            <p className="m-0 text-[14px] font-semibold leading-5 text-body">{service.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
