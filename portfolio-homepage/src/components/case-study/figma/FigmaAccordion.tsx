"use client";

import { useState } from "react";

/**
 * The Situation rows: a numbered list where each row opens to a sentence,
 * plus "Open all" / "Close all". The first row starts open, like the design.
 */
export default function FigmaAccordion({
  rows,
  openAll,
  closeAll,
}: {
  rows: { title: string; body: string }[];
  openAll: string;
  closeAll: string;
}) {
  const [open, setOpen] = useState<boolean[]>(() => rows.map((_, i) => i === 0));
  const allOpen = open.every(Boolean);

  return (
    <div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(rows.map(() => !allOpen))}
          className="min-h-11 px-1 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-muted outline-none hover:text-ink focus-visible:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {allOpen ? closeAll : openAll}
        </button>
      </div>
      <ul className="m-0 list-none border-t border-rule-strong p-0">
        {rows.map((row, i) => {
          const isOpen = open[i];
          const id = `situation-row-${i}`;
          return (
            <li key={row.title} className="border-b border-rule-strong">
              <h3 className="m-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen((cur) => cur.map((v, j) => (j === i ? !v : v)))}
                  className="flex min-h-[72px] w-full items-center gap-4 py-5 text-left outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink"
                >
                  <span aria-hidden="true" className="w-6 shrink-0 font-display text-[11px] font-bold tracking-[0.08em] text-accent-dark">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-[22px] font-medium leading-[27px] text-ink">{row.title}</span>
                  <span aria-hidden="true" className="relative block h-4 w-4 shrink-0">
                    <span className="absolute left-0 top-[7px] h-[2px] w-4 bg-ink" />
                    <span className={`absolute left-[7px] top-0 h-4 w-[2px] bg-ink transition-transform duration-200 ${isOpen ? "scale-y-0" : "scale-y-100"}`} />
                  </span>
                </button>
              </h3>
              <div id={id} role="region" hidden={!isOpen} className="pb-6 pl-10 pr-10">
                <p className="m-0 max-w-[760px] text-[16px] leading-6 text-body">{row.body}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
