"use client";

import Image from "next/image";
import BrowserBar from "./BrowserBar";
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
  const phone = laptop ? video.phonePrefix : undefined;
  return (
    <figure className="m-0">
      <div className={phone ? "flex flex-col items-center gap-6" : undefined}>
      <div
        className={
          laptop
            ? `relative w-full ${phone ? "aspect-[1834/1170] sm:aspect-[2270/1170]" : "mx-auto max-w-[1000px] aspect-[1834/1170]"}`
            : "relative overflow-hidden rounded-[28px] border border-rule-strong bg-ink"
        }
      >
        <div
          className={
            laptop
              ? `absolute flex flex-col overflow-hidden bg-ink [container-type:inline-size] left-[10.69%] top-[4.62%] h-[80.51%] w-[80.59%] ${phone ? "sm:left-[7.753%] sm:top-[5.47%] sm:w-[65.11%]" : ""}`
              : "contents"
          }
        >
        {laptop && <BrowserBar url={video.browserUrl ?? "example.com"} />}
        <div className={laptop ? "relative min-h-0 flex-1" : "contents"}>
        <video
          ref={ref}
          className={laptop ? "block h-full w-full object-cover object-top" : "block h-auto w-full"}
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
                className={`glass-button-ink relative grid place-items-center rounded-full text-white outline-none hover:text-white focus-visible:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-[92px] sm:w-[92px] ${laptop ? "h-12 w-12" : "h-[72px] w-[72px]"}`}
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" width="30" height="30" className="ml-1 block">
                  <path d="M4 2.5v11l9.5-5.5z" fill="currentColor" />
                </svg>
              </button>
            </div>
            <p className={`pointer-events-none absolute bottom-3 left-3 right-3 m-0 max-w-max ${laptop ? "hidden sm:flex" : "flex"} items-center gap-3 rounded-full border border-white/30 bg-ink/55 px-4 py-2 text-[12px] leading-4 text-white backdrop-blur-md sm:bottom-6 sm:left-6 sm:text-[14px]`}>
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.08em] text-white/80">
                {videoLabel} · {video.duration}
              </span>
              <span className="min-w-0 truncate">{video.summary}</span>
            </p>
          </>
        )}
        </div>
        </div>
        {laptop && (
          <>
            <Image
              src="/case/edu-hero-laptop-frame.webp"
              alt=""
              width={1834}
              height={1170}
              quality={90}
              sizes="(min-width: 1280px) 1000px, 92vw"
              className={`pointer-events-none absolute inset-0 h-full w-full ${phone ? "sm:hidden" : ""}`}
            />
            {phone && (
              <Image
                src={`/case/${phone}-hero-frame.webp`}
                alt=""
                width={2270}
                height={1170}
                quality={90}
                sizes="(min-width: 1280px) 1166px, 92vw"
                className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
              />
            )}
          </>
        )}
      </div>
      {phone && (
        <Image
          src={`/case/${phone}-hero-iphone.webp`}
          alt=""
          width={444}
          height={850}
          quality={90}
          sizes="52vw"
          className="h-auto w-[52%] sm:hidden"
        />
      )}
      </div>
    </figure>
  );
}
