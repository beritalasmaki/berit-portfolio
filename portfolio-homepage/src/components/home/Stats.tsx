"use client";

import { Fragment, useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { Digit, ease, parse } from "@/components/case-study/story/CountUpStats";

// Each number rolls for this long, then the next one starts (as on the use case pages).
const DURATION = 1800;
// A beat after the hero has faded in, so the reader sees it start.
const START_DELAY = 900;

/**
 * The numbers: three across on desktop, two columns on mobile (Figma "Proof
 * stats"). They roll up like a mechanical counter, one after another, once the
 * intro is out of the way. The final values are in the server HTML, screen
 * readers get only those, and with reduced motion nothing rolls.
 */
export default function Stats({ copy, compact = false }: { copy: Dictionary["hero"]; compact?: boolean }) {
  const stats = copy.stats;
  const [values, setValues] = useState<number[] | null>(null);
  const [progress, setProgress] = useState<number[]>(() => stats.map(() => 1));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const parsed = stats.map((s) => parse(s.value));
    let frame = 0;
    let started = false;
    const html = document.documentElement;

    const run = () => {
      if (started) return;
      started = true;
      observer.disconnect();
      const start = performance.now() + START_DELAY;
      const tick = (now: number) => {
        const elapsed = now - start;
        if (elapsed >= 0) {
          const ts = parsed.map((_, i) => Math.min(Math.max((elapsed - i * DURATION) / DURATION, 0), 1));
          setProgress(ts);
          setValues(parsed.map((p, i) => (p ? ease(ts[i]) * p.target : 0)));
        }
        if (elapsed < stats.length * DURATION) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    // Wait while the first-visit intro plays (it sets data-intro="pending").
    const observer = new MutationObserver(() => {
      if (html.dataset.intro !== "pending") run();
    });
    setValues(parsed.map(() => 0));
    setProgress(parsed.map(() => 0));
    if (html.dataset.intro === "pending") observer.observe(html, { attributes: true, attributeFilter: ["data-intro"] });
    else run();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [stats]);

  if (compact) {
    // Old-site style: one running line, numbers in accent-dark, labels in
    // ink, small decorative dots between items. It always stays on one line:
    // on a narrow screen the size shrinks with the hero column (cqi, see
    // Hero.tsx) by the length of the text, so Finnish shrinks a little more.
    const chars = stats.reduce((n, s) => n + s.value.length + 1 + s.label.length, 0);
    const fit = `min(16px, calc(100cqi / ${(0.47 * chars + 2.6).toFixed(2)}))`;
    return (
      <section aria-label={copy.statsLabel}>
        <ul
          className="m-0 flex list-none flex-nowrap items-center gap-x-[0.5em] p-0 font-display text-[length:var(--stats-size)] font-semibold leading-[1.5] text-ink lg:text-[18px]"
          style={{ "--stats-size": fit } as React.CSSProperties}
        >
          {stats.map((stat, i) => {
            const p = parse(stat.value);
            const rolling = values !== null && p !== null;
            const places = p ? String(p.target).length : 0;
            return (
              <li key={stat.label} className="flex items-center gap-[0.5em]">
                {i > 0 && <span aria-hidden="true" className="h-[0.25em] w-[0.25em] rounded-full bg-accent" />}
                <span className="whitespace-nowrap">
                  <span className="tabular-nums text-accent-dark">
                    <span className="sr-only">{stat.value}</span>
                    {rolling ? (
                      <span aria-hidden="true" className="inline-flex select-none items-center" style={{ opacity: ease(Math.min(progress[i] / 0.6, 1)) }}>
                        {p.prefix}
                        {Array.from({ length: places }, (_, k) => places - 1 - k).map((place) => (
                          <Fragment key={place}>
                            <Digit value={values[i]} place={place} />
                          </Fragment>
                        ))}
                        {p.suffix}
                      </span>
                    ) : (
                      <span aria-hidden="true">{stat.value}</span>
                    )}
                  </span>{" "}
                  {stat.label}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  return (
    <section aria-label={copy.statsLabel} className={compact ? undefined : "intro-stage"} style={compact ? undefined : ({ "--stage-delay": ".7s" } as React.CSSProperties)}>
      <ul className={`m-0 grid list-none p-0 ${compact ? "grid-cols-3 gap-x-4 border-t border-rule-strong pt-5" : "grid-cols-2 gap-x-4 gap-y-6 pt-6 lg:grid-cols-3 lg:gap-8"}`}>
        {stats.map((stat, i) => {
          const p = parse(stat.value);
          const rolling = values !== null && p !== null;
          const places = p ? String(p.target).length : 0;
          return (
            <li key={stat.label} className="flex flex-col gap-1">
              <span
                className={`font-display font-bold tracking-[-0.01em] text-ink tabular-nums ${compact ? "text-[26px] leading-[30px] lg:text-[32px] lg:leading-[36px]" : "text-[32px] leading-[38px] lg:text-[52px] lg:leading-[58px] lg:tracking-[-0.015em]"}`}
              >
                <span className="sr-only">{stat.value}</span>
                {rolling ? (
                  <span aria-hidden="true" className={`inline-flex select-none items-center ${compact ? "h-[30px] lg:h-[36px]" : "h-[38px] lg:h-[58px]"}`} style={{ opacity: ease(Math.min(progress[i] / 0.6, 1)) }}>
                    {p.prefix}
                    {Array.from({ length: places }, (_, k) => places - 1 - k).map((place) => (
                      <Fragment key={place}>
                        <Digit value={values[i]} place={place} />
                      </Fragment>
                    ))}
                    {p.suffix}
                  </span>
                ) : (
                  <span aria-hidden="true">{stat.value}</span>
                )}
              </span>
              <span className="font-display text-[11px] font-bold uppercase leading-[14px] tracking-[0.08em] text-accent-dark">{stat.label}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
