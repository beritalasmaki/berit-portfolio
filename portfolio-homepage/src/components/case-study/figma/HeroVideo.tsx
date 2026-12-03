"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { FigmaHeroVideo } from "@/data/case-studies";

/**
 * The walkthrough that fills the hero of a study without a device mock-up: a
 * poster with a play button and a small label bar ("VIDEO · 0:34 · what it
 * shows"). Pressing play starts it with controls; nothing autoplays.
 */
export default function HeroVideo({
  video,
  playLabel,
  videoLabel,
}: {
  video: FigmaHeroVideo;
  playLabel: string;
  videoLabel: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    void ref.current?.play();
  };

  const laptop = video.inLaptop;
  return (
    <figure className="m-0">
      <div
        className={laptop ? "relative mx-auto w-full max-w-[1000px]" : "relative overflow-hidden rounded-[28px] border border-rule-strong bg-ink"}
        style={laptop ? { aspectRatio: "1834 / 1170" } : undefined}
      >
        <div
          className={laptop ? "absolute overflow-hidden bg-ink" : "contents"}
          style={laptop ? { left: "10.69%", top: "4.62%", width: "80.59%", height: "80.51%" } : undefined}
        >
        <video
          ref={ref}
          className={laptop ? "block h-full w-full object-cover" : "block h-auto w-full"}
          controls={started}
          playsInline
          preload="metadata"
          poster={video.poster}
          aria-label={video.label}
          width={video.width}
          height={video.height}
          onEnded={() => setStarted(false)}
        >
          <source src={video.src} type="video/mp4" />
        </video>
        {!started && (
          <>
            <div className="absolute inset-0 flex items-center justify-center bg-ink/10">
              <button
                type="button"
                onClick={play}
                data-sound="play"
                aria-label={`${playLabel}: ${video.summary}`}
                className="glass-button-ink relative grid h-[72px] w-[72px] place-items-center rounded-full text-white outline-none hover:text-white focus-visible:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-[92px] sm:w-[92px]"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" width="30" height="30" className="ml-1 block">
                  <path d="M4 2.5v11l9.5-5.5z" fill="currentColor" />
                </svg>
              </button>
            </div>
            <p className="pointer-events-none absolute bottom-3 left-3 right-3 m-0 flex max-w-max items-center gap-3 rounded-full border border-white/30 bg-ink/55 px-4 py-2 text-[12px] leading-4 text-white backdrop-blur-md sm:bottom-6 sm:left-6 sm:text-[14px]">
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.08em] text-white/80">
                {videoLabel} · {video.duration}
              </span>
              <span className="min-w-0 truncate">{video.summary}</span>
            </p>
          </>
        )}
        </div>
        {laptop && (
          <Image
            src="/case/edu-hero-laptop-frame.webp"
            alt=""
            width={1834}
            height={1170}
            quality={90}
            sizes="(min-width: 1280px) 1000px, 92vw"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
        )}
      </div>
    </figure>
  );
}
