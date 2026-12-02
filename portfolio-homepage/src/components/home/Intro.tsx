"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { INTRO_STORAGE_KEY } from "./IntroScript";

// The hero loop is this square of the intro video (source pixels).
const SRC_W = 1280;
const SRC_H = 720;
const CROP = { x: 300, y: 40, s: 680 };
// When each line of text fades up (seconds into the video).
const LINE_AT = [0.6, 2.4];
// The hand-off starts this long before the video ends, while she is already writing again.
const HANDOFF_BEFORE_END = 1.15;
const FLIGHT_MS = 1300;

type Phase = "idle" | "playing" | "flying" | "done";

/**
 * The first-visit intro: intro.mp4 full screen on #F3F1E9, then the drawing
 * flies into the hero's animation slot (FLIP: the crop square maps exactly
 * onto `#hero-slot`) while the page fades up in stages. Behaviour and timings
 * follow project/intro-prototype/index.html.
 */
export default function Intro({ copy }: { copy: Dictionary["intro"] }) {
  const [active, setActive] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const linesRef = useRef<(HTMLParagraphElement | null)[]>([]);
  const flyRef = useRef<(() => void) | null>(null);

  // Decide on the client, after mount, from what <IntroScript> set on <html>.
  useEffect(() => {
    (window as unknown as { __introMounted?: boolean }).__introMounted = true;
    if (document.documentElement.getAttribute("data-intro") === "pending") setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    const root = rootRef.current;
    const iv = videoRef.current;
    if (!root || !iv) return;

    let phase: Phase = "idle";
    const timers: number[] = [];
    const content = document.getElementById("home-content");
    const lines = linesRef.current;

    function layout() {
      // Landscape: the whole frame, letterboxed. Portrait: zoom so the drawing fills the width.
      let k = Math.min(innerWidth / SRC_W, innerHeight / SRC_H);
      let left: number;
      let top: number;
      if (innerWidth / innerHeight < 1) {
        k = Math.min((innerWidth * 0.98) / CROP.s, (innerHeight / SRC_H) * 2);
        left = (innerWidth - CROP.s * k) / 2 - CROP.x * k;
        top = (innerHeight - CROP.s * k) / 2 - CROP.y * k;
      } else {
        left = (innerWidth - SRC_W * k) / 2;
        top = (innerHeight - SRC_H * k) / 2;
      }
      iv!.style.width = SRC_W * k + "px";
      iv!.style.height = SRC_H * k + "px";
      iv!.style.left = left + "px";
      iv!.style.top = top + "px";
      return { k, left, top };
    }

    function fadeAudio(ms: number) {
      if (iv!.muted) return;
      const v0 = iv!.volume;
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / ms);
        iv!.volume = v0 * (1 - t) * (1 - t);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    function fly() {
      if (phase !== "playing") return;
      phase = "flying";
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        /* private mode: the intro may play again on reload, which is fine */
      }
      const v = layout();
      const slot = document.getElementById("hero-slot");
      const r = slot ? slot.getBoundingClientRect() : { left: 0, top: 0, width: CROP.s * v.k };
      const scale = r.width / (CROP.s * v.k);
      const dx = r.left - v.left - CROP.x * v.k * scale;
      const dy = r.top - v.top - CROP.y * v.k * scale;

      // The hero loop starts from 0 where she is writing again (unless it was paused).
      const lv = document.getElementById("hero-loop") as HTMLVideoElement | null;
      if (lv && lv.dataset.userPaused !== "true") {
        lv.currentTime = 0;
        lv.play().catch(() => {});
      }

      // Fade the frame's edges so only the drawing travels into the hero.
      const cx = (CROP.x + CROP.s / 2) * v.k;
      const cy = (CROP.y + CROP.s / 2) * v.k;
      const rad = (CROP.s * v.k) / 2;
      const mask = `radial-gradient(circle ${rad}px at ${cx}px ${cy}px, #000 74%, transparent 100%)`;
      iv!.style.webkitMaskImage = mask;
      iv!.style.maskImage = mask;

      // The page is usable again; focus must not be lost with the overlay.
      content?.removeAttribute("inert");
      (document.getElementById("main") as HTMLElement | null)?.focus({ preventScroll: true });

      requestAnimationFrame(() => {
        iv!.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
        root!.classList.add("flying");
        html.setAttribute("data-intro", "flying");
      });
      fadeAudio(FLIGHT_MS);
      timers.push(
        window.setTimeout(() => {
          iv!.pause();
          iv!.volume = 1;
          phase = "done";
        }, FLIGHT_MS + 150),
        // Let the staged fade-ups finish before their transitions are switched off.
        window.setTimeout(() => html.setAttribute("data-intro", "done"), 2400),
      );
    }

    function onTime() {
      if (phase === "playing") lines.forEach((l, i) => l && iv!.currentTime >= LINE_AT[i] && l.classList.add("on"));
      if (iv!.duration && iv!.duration - iv!.currentTime < HANDOFF_BEFORE_END) fly();
    }
    flyRef.current = fly;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fly();
    };
    const onResize = () => {
      if (phase === "playing") layout();
    };

    // Start.
    window.scrollTo(0, 0);
    phase = "playing";
    content?.setAttribute("inert", "");
    layout();
    iv.addEventListener("timeupdate", onTime);
    iv.addEventListener("ended", fly);
    iv.addEventListener("error", fly);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    skipRef.current?.focus({ preventScroll: true });
    iv.currentTime = 0;
    // If the browser won't autoplay (low-power mode, data saver), skip rather than show a frozen frame.
    iv.play().catch(fly);

    return () => {
      iv.removeEventListener("timeupdate", onTime);
      iv.removeEventListener("ended", fly);
      iv.removeEventListener("error", fly);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      timers.forEach(clearTimeout);
      flyRef.current = null;
      content?.removeAttribute("inert");
      // Unmounted mid-way (route change): never leave the page hidden.
      if (html.getAttribute("data-intro") === "pending" || html.getAttribute("data-intro") === "flying") {
        html.setAttribute("data-intro", "done");
      }
    };
  }, [active]);

  function toggleSound() {
    const iv = videoRef.current;
    if (!iv) return;
    iv.muted = !iv.muted;
    setSoundOn(!iv.muted);
  }

  function skip() {
    flyRef.current?.();
  }

  return (
    <div ref={rootRef} className="intro" id="intro" role={active ? "dialog" : undefined} aria-modal={active ? true : undefined} aria-label={active ? copy.label : undefined}>
      <div className="intro-bg" />
      {active && (
        <>
          <video ref={videoRef} className="intro-video" src="/hero/intro.mp4" muted playsInline preload="auto" aria-label={copy.videoLabel} />
          {(copy.line1 || copy.line2) && (
            <div className="intro-text">
              {[copy.line1, copy.line2].map(
                (line, i) =>
                  line && (
                    <p
                      key={i}
                      ref={(el) => {
                        linesRef.current[i] = el;
                      }}
                    >
                      {line}
                    </p>
                  ),
              )}
            </div>
          )}
          <div className="intro-ctrl">
            <button type="button" onClick={toggleSound} aria-pressed={soundOn} className={`intro-pill ${soundOn ? "intro-pill-on" : ""}`}>
              <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 6v4h3l4 3V3L5 6z" fill="currentColor" stroke="none" />
                {soundOn ? <path d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13.5 3.5a6.5 6.5 0 0 1 0 9" /> : <path d="m11.5 6 3 4m0-4-3 4" />}
              </svg>
              {soundOn ? copy.soundOn : copy.soundOff}
            </button>
            <button ref={skipRef} type="button" onClick={skip} className="intro-pill">
              {copy.skip}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
