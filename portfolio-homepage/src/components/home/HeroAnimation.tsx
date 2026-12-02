"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * The hero's drawing: a seamless 10-second loop of Berit writing, thinking
 * and getting an idea, melted into the page by a soft radial mask.
 *
 * - `#hero-slot` is the box the intro's drawing flies into (Intro.tsx maps
 *   the video's crop square exactly onto it), and `#hero-loop` is the loop
 *   that takes over from the intro video.
 * - Pause / play button for WCAG 2.2.2 (moving content longer than 5 s).
 *   The choice is written to `data-user-paused` so the intro respects it.
 * - prefers-reduced-motion: no video at all, only the still frame.
 */
export default function HeroAnimation({ copy }: { copy: Dictionary["hero"]["animation"] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Autoplay, started from here rather than the `autoplay` attribute so that
  // the video never starts for people who asked for reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced) return;
    video.play().catch(() => {
      /* blocked (e.g. low-power mode): the poster stays, the button plays it */
      setPaused(true);
      video.dataset.userPaused = "true";
    });
  }, [reduced]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.dataset.userPaused = "false";
      void video.play();
      setPaused(false);
    } else {
      video.dataset.userPaused = "true";
      video.pause();
      setPaused(true);
    }
  }

  return (
    <div id="hero-slot" className="hero-slot relative mx-auto aspect-square w-full max-w-[500px] lg:mx-0" role="img" aria-label={copy.alt}>
      <div className="hero-art-mask absolute inset-0" aria-hidden="true">
        {reduced ? (
          <Image src="/hero/hero-loop-poster.jpg" alt="" fill sizes="(min-width: 1024px) 500px, 90vw" className="object-cover" priority />
        ) : (
          <video
            ref={videoRef}
            id="hero-loop"
            className="hero-loop absolute inset-0 h-full w-full object-cover"
            src="/hero/hero-loop.mp4"
            poster="/hero/hero-loop-poster.jpg"
            muted
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
          />
        )}
      </div>
      {!reduced && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? copy.play : copy.pause}
          className="hero-pause absolute bottom-[6%] right-[6%] grid h-11 w-11 place-items-center rounded-full border border-rule-strong bg-white/80 text-ink transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="currentColor">
            {paused ? (
              <path d="M4 2.5v11a.8.8 0 0 0 1.2.7l9-5.5a.8.8 0 0 0 0-1.4l-9-5.5A.8.8 0 0 0 4 2.5z" />
            ) : (
              <>
                <rect x="3" y="2" width="3.5" height="12" rx="1" />
                <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
              </>
            )}
          </svg>
        </button>
      )}
    </div>
  );
}
