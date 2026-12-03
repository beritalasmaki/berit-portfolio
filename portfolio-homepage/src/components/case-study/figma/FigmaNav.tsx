"use client";

import { useEffect, useState } from "react";

export type FigmaNavItem = { id: string; label: string };

// A section becomes current once its top passes this fraction of the viewport.
const READ = 0.35;

/**
 * The sticky page nav beside the sections: number + label, the current one
 * underlined. Current section comes from the scroll position. Hidden below
 * lg, where the sections run full width.
 */
export default function FigmaNav({ items, title }: { items: FigmaNavItem[]; title: string }) {
  const [current, setCurrent] = useState(items[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * READ;
      let active = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) active = item.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        active = items[items.length - 1]?.id;
      }
      setCurrent(active);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav aria-label={title} className="sticky top-24 hidden self-start lg:block">
      <ol className="m-0 flex list-none flex-col gap-3 p-0">
        {items.map((item, i) => {
          const on = item.id === current;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={`inline-flex min-h-11 items-center gap-3 border-b-2 font-display text-[11px] font-bold uppercase tracking-[0.08em] outline-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  on ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                <span aria-hidden="true" className={on ? "text-accent-dark" : ""}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
