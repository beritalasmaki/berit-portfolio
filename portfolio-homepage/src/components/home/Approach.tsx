import SectionDivider from "./SectionDivider";
import type { Dictionary } from "@/i18n/dictionaries";

type Copy = Dictionary["approach"];

const CX = 210;
const CY = 214;
const R = 158.5;
const at = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
};
const DOT_ANGLES = [-90, -18, 54, 126, 198];
const ARROW_ANGLES = [-54, 18, 90, 162, 234];

/** Ring of five stages around a three-circle Venn (Figma "Loop diagram"). */
function LoopDiagram({ copy }: { copy: Copy }) {
  const [research, define, ideate, tryIt, learn] = copy.loopStages;
  const stage = "font-mono-label uppercase";
  const stageProps = { fill: "#A45B0B", fontSize: 14.45, letterSpacing: "0.1em", textAnchor: "middle" as const };
  return (
    <svg
      viewBox="-16 0 468 420"
      role="img"
      aria-label={copy.loopAlt}
      className="block h-auto w-full max-w-[320px] lg:max-w-[420px] shrink-0"
    >
      <circle cx={CX} cy={CY} r="158" fill="none" stroke="#8A8580" strokeWidth="1.56" strokeDasharray="1.67 5.56" />
      <circle cx="158" cy="180" r="70" fill="none" stroke="#222" strokeWidth="1.3" />
      <circle cx="262" cy="180" r="70" fill="none" stroke="#8A8580" strokeWidth="1.3" />
      <circle cx="210" cy="262" r="70" fill="none" stroke="#222" strokeWidth="1.3" />
      {DOT_ANGLES.map((deg) => {
        const [x, y] = at(deg);
        return <circle key={deg} cx={x} cy={y} r="6.5" fill="#FC890C" />;
      })}
      {ARROW_ANGLES.map((deg) => {
        const [x, y] = at(deg);
        return (
          <path
            key={deg}
            d="M-4 -5.5 L3 0 L-4 5.5"
            transform={`translate(${x} ${y}) rotate(${deg + 90})`}
            fill="none"
            stroke="#FC890C"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
      <g className={stage} style={{ fontFamily: "var(--font-quicksand), sans-serif", fontWeight: 700 }}>
        <text x="215" y="40" {...stageProps}>{research}</text>
        <text x="380" y="172" {...stageProps} textAnchor="start">{define}</text>
        <text x="322" y="348" {...stageProps} textAnchor="start">{ideate}</text>
        <text x="104" y="348" {...stageProps} textAnchor="end">{tryIt}</text>
        <text x="48" y="172" {...stageProps} textAnchor="end">{learn}</text>
      </g>
      <g style={{ fontFamily: "var(--font-nunito), sans-serif", fontWeight: 600 }} fill="#222" fontSize="14" textAnchor="middle">
        <text x="140" y="178">{copy.loopCircles[0]}</text>
        <text x="280" y="178">{copy.loopCircles[1]}</text>
        <text x="210" y="281">{copy.loopCircles[2]}</text>
      </g>
    </svg>
  );
}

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
      <ol className="relative m-0 flex list-none flex-col gap-7 p-0 lg:grid lg:grid-cols-3 lg:gap-[43px]">
        <span
          aria-hidden="true"
          className="absolute left-[21px] top-[30px] bottom-[60px] w-[2px] bg-accent lg:hidden"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 808 40"
          preserveAspectRatio="none"
          className="absolute left-[15.4%] top-2 hidden h-10 w-[69.3%] lg:block"
        >
          <path d="M0 20 C90 -2 190 42 404 20 S 720 -2 808 20" fill="none" stroke="#FC890C" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        {copy.steps.map((step, i) => (
          <li key={step.title} className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-3 lg:text-center">
            <span
              aria-hidden="true"
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono-label text-[13px] leading-4 lg:h-14 lg:w-14 ${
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
