"use client";

import { useEffect, useRef } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * "What I do": three short columns on desktop, three white cards on mobile
 * (Figma "What I do list" / "What I do exactly").
 */
export default function Services({ copy }: { copy: Dictionary["hero"] }) {
  const list = useRef<HTMLUListElement>(null);

  // Each card pops in when it is itself on screen; cards arriving together
  // (the desktop row) follow one another.
  useEffect(() => {
    const cards = Array.from(list.current?.children ?? []) as HTMLElement[];
    if (list.current) list.current.dataset.ready = "";
    const show = (card: HTMLElement, delay: number) => {
      card.style.setProperty("--delay", `${delay}ms`);
      card.dataset.shown = "";
    };
    if (typeof IntersectionObserver === "undefined") {
      cards.forEach((card) => show(card, 0));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        // On page load the cards wait for the greeting to pop in first.
        const start = performance.now() < 2000 ? 2400 : 0;
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            show(entry.target as HTMLElement, start + i * 450);
            observer.unobserve(entry.target);
          });
      },
      // As soon as a card's top edge is a little way into the screen.
      { threshold: 0, rootMargin: "0px 0px -32px 0px" }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label={copy.servicesLabel} className="flex flex-col gap-7 lg:gap-0">
      <p className="m-0 font-display text-[11px] font-bold uppercase leading-[14px] tracking-[0.08em] text-muted lg:hidden" aria-hidden="true">
        {copy.servicesLabel}
      </p>
      <ul ref={list} className="m-0 flex list-none flex-col gap-[18px] p-0 lg:grid lg:grid-cols-3 lg:gap-10">
        {copy.services.map((service) => (
          // Pops in like a speech bubble, then floats (globals.css): the li pops, the card inside floats.
          <li key={service.title} className="bubble flex flex-col">
            <div className="bubble-float flex flex-1 flex-col gap-[10px] rounded-[28px] border border-rule-strong bg-white px-[22px] pb-6 pt-[22px] lg:gap-[6px] lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:pt-5">
              <span aria-hidden="true" className="mb-[6px] block h-1 w-7 rounded-[2px] bg-accent lg:hidden" />
              <h2 className="m-0 font-display text-[21px] font-bold leading-[27px] tracking-[-0.01em] text-ink">{service.title}</h2>
              <p className="m-0 text-[14px] font-semibold leading-5 text-body">{service.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
