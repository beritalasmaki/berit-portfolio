"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryImage } from "@/data/case-studies";

/**
 * A before/after comparison: the "before" image is on the left and the "after"
 * image on the right of a slider. The slider is a real range input, so it works with the keyboard
 * (arrow keys) and a screen reader, and by dragging.
 */
export default function BeforeAfter({
  before,
  after,
  beforeLabel,
  afterLabel,
  dragLabel,
  sliderLabel,
  startAt = 50,
}: {
  before: GalleryImage;
  after: GalleryImage;
  beforeLabel: string;
  afterLabel: string;
  dragLabel: string;
  sliderLabel: string;
  /** Where the divider starts, in percent from the left. Put it on the feature being compared. */
  startAt?: number;
}) {
  const [pos, setPos] = useState(startAt);
  return (
    <figure className="m-0 flex flex-col gap-4">
      <div
        className="relative overflow-hidden rounded-[24px] border border-rule-strong bg-white"
        style={{ aspectRatio: `${before.width} / ${before.height}` }}
      >
        <Image src={before.src} alt={before.alt} fill quality={90} sizes="(min-width: 1280px) 926px, 92vw" className="object-cover object-top" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <Image src={after.src} alt={after.alt} fill quality={90} sizes="(min-width: 1280px) 926px, 92vw" className="object-cover object-top" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-accent" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-white text-[14px] font-bold text-ink shadow-md">
            ⇄
          </span>
        </div>
        <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-pill bg-ink/80 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-white">
          {dragLabel}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={sliderLabel}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="flex justify-between gap-4 text-[14px] leading-5 text-body">
        <span>{beforeLabel}</span>
        <span className="text-right">{afterLabel}</span>
      </figcaption>
    </figure>
  );
}
