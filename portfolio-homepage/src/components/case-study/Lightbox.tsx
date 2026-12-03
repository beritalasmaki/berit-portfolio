"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type { GalleryImage } from "@/data/case-studies";
import type { Dictionary } from "@/i18n/dictionaries";

const FOCUSABLE_SELECTOR =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

// Horizontal distance (px) a touch has to travel before it counts as a
// swipe rather than a tap or a slightly-crooked vertical scroll.
const SWIPE_THRESHOLD = 50;

// Length of the closing animation; keep in step with `lb-out` in globals.css.
const CLOSE_MS = 220;

const GLASS_STATIC =
  "border border-white/30 bg-white/15 text-white shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl backdrop-saturate-150";
const GLASS = `${GLASS_STATIC} transition-[background-color,transform] duration-200 hover:bg-white/30 focus-visible:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95`;

/**
 * The screenshot viewer, shared by the gallery, the story figures and the
 * Figma case layout. A floating panel over a dimmed, blurred page: the image
 * is fitted to the screen (so it is as sharp as its source allows), clicking
 * it shows it at full size, and moving between images cross-fades and slides.
 * Mounted only while open: mounting locks body scroll and moves focus into
 * the dialog, unmounting gives focus back to `returnFocusRef`.
 */
export default function Lightbox({
  images,
  index,
  onClose,
  onIndexChange,
  returnFocusRef,
  copy,
}: {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  returnFocusRef: RefObject<HTMLElement | null>;
  copy: Dictionary["caseStudy"];
}) {
  const [zoomed, setZoomed] = useState(false);
  const [closing, setClosing] = useState(false);
  // Which way the last step went, for the slide direction of the next image.
  const [direction, setDirection] = useState<1 | -1>(1);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const current = images[index];
  const many = images.length > 1;

  const close = useCallback(() => {
    if (closing) return;
    setClosing(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    closeTimer.current = window.setTimeout(onClose, reduce ? 0 : CLOSE_MS);
  }, [closing, onClose]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const step = useCallback(
    (delta: number) => {
      if (images.length < 2) return;
      setDirection(delta > 0 ? 1 : -1);
      setZoomed(false);
      onIndexChange((index + delta + images.length) % images.length);
    },
    [index, images.length, onIndexChange]
  );

  // Swipe is touch-only on purpose: a desktop mouse-drag is never a swipe.
  function onTouchStart(event: React.TouchEvent) {
    touchStartRef.current =
      event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  }

  function onTouchEnd(event: React.TouchEvent) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || !many || zoomed) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return;
    step(dx < 0 ? 1 : -1);
  }

  // Lock body scroll, move focus in, and hand it back on close.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const returnTo = returnFocusRef.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      returnTo?.focus();
    };
  }, [returnFocusRef]);

  // Escape / arrow keys / focus trap.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "Tab") {
        const container = dialogRef.current;
        if (!container) return;
        const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [close, step]);

  if (!current) return null;

  return (
    <div
      className={`lb-backdrop fixed inset-0 z-[60] flex cursor-zoom-out flex-col items-center justify-center bg-[#1a1612]/40 backdrop-blur-2xl backdrop-saturate-150 ${closing ? "lb-closing" : ""}`}
      onClick={close}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={current.caption || current.alt}
        className="lb-panel relative flex h-full w-full cursor-auto flex-col items-center justify-center px-4 pb-24 pt-16 sm:px-[clamp(24px,5vw,72px)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* The image area. Clicking empty space around the image closes the
            viewer; clicking the image itself toggles full size. */}
        <div
          className={`flex min-h-0 w-full flex-1 items-center justify-center ${zoomed ? "overflow-auto" : "overflow-visible"}`}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div
            key={current.src}
            className={`${direction === 1 ? "lb-slide-next" : "lb-slide-prev"} ${zoomed ? "m-auto" : "max-h-full max-w-full"}`}
          >
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? copy.zoomOut : copy.zoomIn}
              className={`block max-h-full max-w-full rounded-[18px] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                // UI screenshots with small text: the highest quality, and a
                // size hint that asks for the full-screen version.
                quality={95}
                sizes={zoomed ? `${current.width}px` : "(min-width: 1024px) 80vw, 96vw"}
                style={zoomed ? { width: current.width, maxWidth: "none", height: "auto" } : undefined}
                className={`block rounded-[18px] bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ${zoomed ? "" : "h-auto max-h-[calc(100vh-176px)] w-auto max-w-full"}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Floating glass controls */}
      <button
        ref={closeButtonRef}
        type="button"
        onClick={close}
        aria-label={copy.close}
        className={`lb-chrome absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full sm:right-6 sm:top-6 ${GLASS}`}
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>

      <div
        className="lb-chrome pointer-events-none absolute inset-x-0 bottom-5 flex justify-center px-4 sm:bottom-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={`pointer-events-auto flex max-w-full items-center gap-1 rounded-full py-1.5 pl-2 pr-2 ${GLASS_STATIC}`}>
          {many && (
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={copy.prevScreenshot}
              className={`hidden h-11 w-11 shrink-0 items-center justify-center rounded-full text-[20px] leading-none transition-colors duration-200 hover:bg-white/25 focus-visible:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:inline-flex`}
            >
              ‹
            </button>
          )}
          <p className="m-0 min-w-0 truncate px-3 text-center font-display text-[13px] font-semibold tracking-[0.02em] text-white">
            {current.caption || current.alt}
            {many && (
              <span className="text-white/70">
                {"  ·  "}
                {index + 1} / {images.length}
              </span>
            )}
          </p>
          {many && (
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={copy.nextScreenshot}
              className={`hidden h-11 w-11 shrink-0 items-center justify-center rounded-full text-[20px] leading-none transition-colors duration-200 hover:bg-white/25 focus-visible:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:inline-flex`}
            >
              ›
            </button>
          )}
        </div>
      </div>
      {/* Swipe is invisible until tried, and on a phone it is the only way
          to reach the other screenshots, so it gets an explicit label.
          aria-hidden: the counter already tells assistive tech where it is. */}
      {many && (
        <p aria-hidden="true" className="lb-chrome pointer-events-none absolute inset-x-0 bottom-[84px] m-0 text-center text-[11px] font-bold uppercase tracking-[0.08em] text-white/70 sm:hidden">
          {copy.swipeHint}
        </p>
      )}
    </div>
  );
}
