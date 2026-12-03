"use client";

import { useRef, useState } from "react";
import type { FigmaVideoData } from "@/data/case-studies";

/**
 * A screen recording under a row of screenshots. It starts as its first frame
 * with a play button; pressing it starts the video with controls visible.
 * Nothing autoplays.
 */
export default function FigmaVideo({ video, playLabel }: { video: FigmaVideoData; playLabel: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    void ref.current?.play();
  };

  return (
    <figure className="m-0 flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-[24px] border border-rule-strong bg-ink">
        <video
          ref={ref}
          className="block h-auto w-full"
          controls={started}
          playsInline
          muted
          preload="metadata"
          aria-label={video.label}
          width={video.width}
          height={video.height}
          onEnded={() => setStarted(false)}
        >
          {/* #t=0.1 makes the browser show a real frame instead of black. */}
          <source src={`${video.src}#t=0.1`} type="video/mp4" />
        </video>
        {!started && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/10">
            <button
              type="button"
              onClick={play}
              data-sound="play"
              className="glass-button-ink relative inline-flex min-h-11 items-center gap-3 rounded-pill p-2 pr-5 text-[14px] font-semibold text-white outline-none hover:text-white focus-visible:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-accent">
                <svg viewBox="0 0 16 16" width="14" height="14" className="ml-0.5 block">
                  <path d="M4 2.5v11l9.5-5.5z" fill="#222" />
                </svg>
              </span>
              {playLabel}
            </button>
          </div>
        )}
      </div>
      <figcaption className="m-0 text-[16px] leading-6 text-body">{video.caption}</figcaption>
    </figure>
  );
}
