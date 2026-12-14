import LoopDiagram from "./LoopDiagram";
import SectionDivider from "./SectionDivider";
import type { Dictionary } from "@/i18n/dictionaries";

type Copy = Dictionary["approach"];

export default function Approach({ copy }: { copy: Copy }) {
  return (
    <section aria-labelledby="approach-heading" className="flex flex-col gap-7 lg:gap-10">
      <SectionDivider />
      <div className="flex flex-col gap-2 lg:pt-0">
        <p className="m-0 font-mono-label text-[13px] leading-4 tracking-[0.1em] uppercase text-muted">{copy.label}</p>
        <h2
          id="approach-heading"
          className="m-0 font-display font-bold text-ink text-[32px] leading-[38px] tracking-[-0.03em] lg:text-[36px] lg:leading-[42px] lg:tracking-[-0.022em]"
        >
          {copy.title}
        </h2>
      </div>

      {/* Steps: numbered nodes on a line. Horizontal from lg, vertical below. */}
      <ol className="relative m-0 flex list-none flex-col gap-7 p-0 lg:grid lg:grid-cols-4 lg:gap-8">
        <svg
          aria-hidden="true"
          viewBox="0 0 808 40"
          preserveAspectRatio="none"
          className="absolute left-[12.5%] top-2 hidden h-10 w-[75%] lg:block"
        >
          <path d="M0 20 C90 -2 190 42 404 20 S 720 -2 808 20" fill="none" stroke="#FC890C" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        {copy.steps.map((step, i) => (
          <li key={step.title} className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-3 lg:text-center">
            {/* Phone: a line from this node to the next one (gap 28px + half a
                44px node), so it always ends at the last node however tall
                the steps are. */}
            {i < copy.steps.length - 1 && (
              <span aria-hidden="true" className="absolute left-[21px] top-[22px] -bottom-[50px] w-[2px] bg-accent lg:hidden" />
            )}
            <span
              aria-hidden="true"
              className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono-label text-[13px] leading-4 lg:h-14 lg:w-14 ${
                i === 2 ? "bg-accent text-ink" : "bg-ink text-cream"
              }`}
            >
              {i + 1}
            </span>
            <div className="flex flex-col gap-[6px] lg:gap-3">
              <h3 className="m-0 font-display font-bold text-ink text-[21px] leading-[27px] tracking-[-0.01em]">
                <span className="sr-only">{i + 1}. </span>
                {step.title}
              </h3>
              <p className="m-0 text-[14px] leading-5 font-semibold text-body">{step.body}</p>
              <p className="m-0 text-[14px] leading-5 font-semibold text-ink">
                <span className="mr-2 font-mono-label text-[11px] leading-4 tracking-[0.1em] uppercase text-accent-dark">{copy.outcomeLabel}</span>
                {step.outcome}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* The learning loop. */}
      <div className="flex flex-col items-center gap-7 pt-2 lg:flex-row lg:gap-14 lg:pt-4">
        <LoopDiagram copy={copy} />
        <div className="flex w-full min-w-0 flex-col gap-[18px] lg:gap-[22px]">
          <h3 className="m-0 font-display font-bold text-ink text-[21px] leading-[27px] tracking-[-0.01em]">{copy.loopTitle}</h3>
          <p className="m-0 text-[16px] leading-[26px] font-semibold text-body lg:font-bold">{copy.loopBody}</p>
          <ul className="m-0 grid list-none grid-cols-1 gap-[10px] p-0 lg:grid-cols-3 lg:gap-[14px]">
            {copy.lenses.map((lens) => (
              <li
                key={lens.label}
                className="flex flex-col gap-2 rounded-[22px] border border-rule-strong bg-white px-[18px] pb-[18px] pt-4"
              >
                <span className="font-mono-label text-[13px] leading-4 tracking-[0.1em] uppercase text-accent-dark">{lens.label}</span>
                <span className="text-[14px] leading-5 font-semibold text-ink">{lens.question}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
