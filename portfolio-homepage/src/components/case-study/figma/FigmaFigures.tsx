"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryImage } from "@/data/case-studies";
import type { Dictionary } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import Lightbox from "../Lightbox";

// Full-page phone captures are shown cropped to the top, like in the design.
const MIN_RATIO = 0.5;

/**
 * One row of screenshots at equal height with a single caption underneath
 * (the Figma case study layout). Each image's flex-grow is its aspect ratio,
 * so a desktop screen and a phone screen line up without sideways cropping.
 * Every image opens the shared lightbox.
 */
export default function FigmaFigures({
  images,
  caption,
  copy,
  aspect,
}: {
  images: GalleryImage[];
  caption: string;
  copy: Dictionary["caseStudy"];
  /** One crop ratio for a single wide image (the lightbox still shows it whole). */
  aspect?: number;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  function openAt(i: number) {
    lastTriggerRef.current = triggerRefs.current[i];
    setOpenIndex(i);
  }

  return (
    <figure className="m-0 flex flex-col gap-4">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
        {images.map((image, i) => {
          const ratio = aspect ?? Math.max(image.width / image.height, MIN_RATIO);
          const tall = ratio < 0.8;
          return (
            <button
              key={image.src}
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              onClick={() => openAt(i)}
              aria-label={fmt(copy.story.enlarge, { caption: image.caption || caption })}
              className={`group relative block w-full min-w-0 cursor-zoom-in overflow-hidden rounded-[24px] border border-rule-strong bg-white outline-none transition-shadow duration-200 hover:shadow-[0_8px_28px_rgba(164,91,11,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                tall ? "max-sm:mx-auto max-sm:max-w-[280px]" : ""
              } ${images.length === 1 && ratio > 1.5 ? "max-sm:!aspect-[4/3]" : ""}`}
              style={{ flex: `${ratio} 1 0%`, aspectRatio: `${ratio}` }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                quality={90}
                sizes={images.length === 1 ? "(min-width: 1024px) 926px, 92vw" : "(min-width: 1024px) 460px, 92vw"}
                className="object-cover object-top"
              />
            </button>
          );
        })}
      </div>
      <figcaption className="m-0 text-[16px] leading-6 text-body">{caption}</figcaption>
      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
          returnFocusRef={lastTriggerRef}
          copy={copy}
        />
      )}
    </figure>
  );
}
