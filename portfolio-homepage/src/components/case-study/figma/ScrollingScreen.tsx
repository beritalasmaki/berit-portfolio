"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import BrowserBar, { BROWSER_BAR_SHARE } from "./BrowserBar";

/**
 * A device mock-up whose screen is a hole in the frame image, with a tall
 * screenshot behind it that scrolls slowly down and back (`hero-scroll` in
 * globals.css). Reads as someone scrolling through the page; stands still for
 * people who prefer reduced motion.
 */
export default function ScrollingScreen({
  frameSrc,
  frameWidth,
  frameHeight,
  screen,
  screenSrc,
  screenWidth,
  screenHeight,
  alt,
  className = "",
  sizes,
  priority,
  browserUrl = "example.com",
}: {
  frameSrc: string;
  frameWidth: number;
  frameHeight: number;
  /** Where the screen sits in the frame, as percentages of the frame. */
  screen: { left: number; top: number; width: number; height: number };
  screenSrc: string;
  screenWidth: number;
  screenHeight: number;
  alt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
  /** Address shown in the drawn browser bar. */
  browserUrl?: string;
}) {
  // Starts from the top once the whole screen is in view.
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setPlay(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.9 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll only as far as the picture reaches: a screenshot that is barely
  // taller than the screen moves a little, a tall one up to 45% of its height.
  const screenAspect = (frameWidth * screen.width) / (frameHeight * screen.height * (1 - BROWSER_BAR_SHARE / 100));
  const shift = -Math.min(45, Math.max(0, (1 - screenWidth / screenHeight / screenAspect) * 100));

  return (
    <div className={`relative ${className}`} style={{ aspectRatio: `${frameWidth} / ${frameHeight}` }}>
      <div
        ref={ref}
        className="absolute flex flex-col overflow-hidden bg-white [container-type:inline-size]"
        style={{ left: `${screen.left}%`, top: `${screen.top}%`, width: `${screen.width}%`, height: `${screen.height}%` }}
      >
        <BrowserBar url={browserUrl} />
        <div className="relative min-h-0 flex-1 overflow-hidden">
        <Image
          src={screenSrc}
          alt=""
          width={screenWidth}
          height={screenHeight}
          quality={90}
          sizes={sizes}
          priority={priority}
          aria-hidden="true"
          style={{ animationPlayState: play ? "running" : "paused", ["--hero-shift" as string]: `${shift}%` }}
          className="hero-scroll block h-auto w-full max-w-none will-change-transform"
        />
        </div>
      </div>
      <Image
        src={frameSrc}
        alt={alt}
        width={frameWidth}
        height={frameHeight}
        quality={90}
        sizes={sizes}
        priority={priority}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
