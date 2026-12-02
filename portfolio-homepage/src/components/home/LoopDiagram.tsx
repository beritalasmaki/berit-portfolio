"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

type Copy = Dictionary["approach"];

const CX = 210;
const CY = 214;
const R = 158.5;
const STAGES = 5;
const STEP = 360 / STAGES;
/** One lap in ms: slow enough to read each stage as it passes. */
const PERIOD = 30000;

const at = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
};
// Stage i sits at -90 + i * 72 degrees: research on top, then clockwise.
const stageAngle = (i: number) => -90 + i * STEP;
const ARROW_ANGLES = [-54, 18, 90, 162, 234];

// Where each label goes: [x, y, text-anchor]. Matches the Figma frame.
const LABELS: [number, number, "middle" | "start" | "end"][] = [
  [215, 40, "middle"],
  [380, 172, "start"],
  [322, 348, "start"],
  [104, 348, "end"],
  [48, 172, "end"],
];

/**
 * The learning loop: a ring of five stages around a three-circle Venn.
 * A small dot travels clockwise and lights the stage it passes. It pauses
 * while the pointer or keyboard focus is on the diagram, and has an explicit
 * Pause/Play button (WCAG 2.2.2). A stage can be selected (click, tap, Enter
 * or Space) to stop on it and read a line about it. With reduced motion it
 * starts paused. The travelling dot is moved by script, not CSS, so no
 * layout or re-render happens per frame.
 */
export default function LoopDiagram({ copy }: { copy: Copy }) {
  const travellerRef = useRef<SVGGElement>(null);
  const angleRef = useRef(0); // progress in degrees, 0 = research
  const pausedRef = useRef(true);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const [userPaused, setUserPaused] = useState(true);
  const [active, setActive] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  const sync = (userValue: boolean) => {
    pausedRef.current = userValue || hoverRef.current || focusRef.current;
  };

  const place = () => {
    travellerRef.current?.setAttribute("transform", `rotate(${angleRef.current} ${CX} ${CY})`);
  };

  // Start the animation unless the visitor prefers reduced motion.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReady(true);
    if (!reduce) {
      setUserPaused(false);
      sync(false);
    }
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let current: number | null = null;
    const tick = (now: number) => {
      if (!pausedRef.current) {
        angleRef.current = (angleRef.current + ((now - last) / PERIOD) * 360) % 360;
        place();
        const idx = Math.floor((angleRef.current + STEP / 2) / STEP) % STAGES;
        if (idx !== current) {
          current = idx;
          setActive(idx);
        }
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const select = (i: number) => {
    angleRef.current = i * STEP;
    place();
    setSelected(i);
    setActive(i);
    setUserPaused(true);
    sync(true);
  };

  const toggle = () => {
    const next = !userPaused;
    setUserPaused(next);
    if (!next) setSelected(null);
    sync(next);
  };

  const shown = active ?? selected;
  const stageNames = copy.loopStages;

  return (
    <div className="flex w-full max-w-[320px] shrink-0 flex-col gap-3 lg:max-w-[420px]">
      <div
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") {
            hoverRef.current = true;
            sync(userPaused);
          }
        }}
        onPointerLeave={() => {
          hoverRef.current = false;
          sync(userPaused);
        }}
        onFocus={() => {
          focusRef.current = true;
          sync(userPaused);
        }}
        onBlur={() => {
          focusRef.current = false;
          sync(userPaused);
        }}
      >
        <svg viewBox="-16 0 468 420" role="group" aria-label={copy.loopAlt} className="block h-auto w-full" style={{ overflow: "visible" }}>
          <circle cx={CX} cy={CY} r="158" fill="none" stroke="#8A8580" strokeWidth="1.56" strokeDasharray="1.67 5.56" />
          <circle cx="158" cy="180" r="70" fill="none" stroke="#222" strokeWidth="1.3" />
          <circle cx="262" cy="180" r="70" fill="none" stroke="#8A8580" strokeWidth="1.3" />
          <circle cx="210" cy="262" r="70" fill="none" stroke="#222" strokeWidth="1.3" />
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
          {ready && (
            <g ref={travellerRef} aria-hidden="true">
              <circle cx={CX} cy={CY - R} r="13" fill="#FC890C" fillOpacity="0.18" />
              <circle cx={CX} cy={CY - R} r="5" fill="#222" />
            </g>
          )}
          {Array.from({ length: STAGES }, (_, i) => {
            const [x, y] = at(stageAngle(i));
            const on = shown === i;
            const [lx, ly, anchor] = LABELS[i];
            return (
              <g
                key={i}
                role="button"
                tabIndex={0}
                aria-pressed={selected === i}
                aria-label={stageNames[i]}
                className="loop-stage cursor-pointer outline-none"
                onClick={() => select(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    select(i);
                  }
                }}
              >
                {/* Generous hit area (at least 44 CSS px at the smallest size). */}
                <rect x={lx - (anchor === "middle" ? 55 : anchor === "start" ? 6 : 96)} y={ly - 36} width="116" height="64" rx="14" fill="transparent" className="loop-focus" />
                {on && <circle cx={x} cy={y} r="11.5" fill="none" stroke="#FC890C" strokeWidth="1.6" />}
                <circle cx={x} cy={y} r={on ? 7.5 : 6.5} fill="#FC890C" />
                <text
                  x={lx}
                  y={ly}
                  fill={on ? "#222" : "#A45B0B"}
                  fontSize="14.45"
                  textAnchor={anchor}
                  className="font-mono-label uppercase"
                  style={{ fontFamily: "var(--font-quicksand), sans-serif", fontWeight: 700, letterSpacing: "0.1em", textDecoration: on ? "underline" : "none", textUnderlineOffset: 4 }}
                >
                  {stageNames[i]}
                </text>
              </g>
            );
          })}
          <g style={{ fontFamily: "var(--font-nunito), sans-serif", fontWeight: 600, pointerEvents: "none" }} fill="#222" fontSize="14" textAnchor="middle" aria-hidden="true">
            <text x="140" y="178">{copy.loopCircles[0]}</text>
            <text x="280" y="178">{copy.loopCircles[1]}</text>
            <text x="210" y="281">{copy.loopCircles[2]}</text>
          </g>
        </svg>
      </div>

      <div className="flex min-h-[84px] items-start justify-between gap-3">
        <p aria-live={selected !== null ? "polite" : "off"} className="m-0 min-w-0 flex-1 text-[14px] leading-5 font-semibold text-body">
          {shown !== null ? (
            <>
              <span className="mb-1 block font-mono-label text-[11px] leading-[14px] tracking-[0.08em] uppercase text-accent-dark">{stageNames[shown]}</span>
              {copy.loopNotes[shown]}
            </>
          ) : (
            copy.loopHint
          )}
        </p>
        <button
          type="button"
          onClick={toggle}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-pill border-[1.5px] border-rule-strong bg-white px-4 font-mono-label text-[11px] tracking-[0.08em] uppercase text-ink hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
            {userPaused ? <path d="M3 1.5v9l7-4.5z" /> : <path d="M2.5 1.5h2.8v9H2.5zM6.7 1.5h2.8v9H6.7z" />}
          </svg>
          {userPaused ? copy.loopPlay : copy.loopPause}
        </button>
      </div>
    </div>
  );
}
