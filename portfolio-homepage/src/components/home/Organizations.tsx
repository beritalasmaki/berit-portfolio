import Image from "next/image";
import SectionDivider from "./SectionDivider";
import { clientLogos } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * "Organizations I have worked with": the logo marquee from before, inside the
 * new section frame (divider, label, row). The second copy of the list is
 * aria-hidden so screen readers hear each logo once; reduced motion stops the
 * track and lets the row scroll (see `.logo-marquee` in globals.css).
 */
export default function Organizations({ copy }: { copy: Dictionary["clients"] }) {
  return (
    <section aria-labelledby="clients-heading" className="flex flex-col gap-5">
      <SectionDivider />
      <h2
        id="clients-heading"
        className="m-0 pt-5 font-mono-label text-[13px] leading-4 tracking-[0.1em] uppercase text-muted"
      >
        {copy.heading}
      </h2>
      <div className="logo-marquee">
        <ul className="logo-marquee-track list-none m-0 p-0">
          {[0, 1].map((round) =>
            clientLogos.map((logo) => (
              <li
                key={`${round}-${logo.name}`}
                aria-hidden={round === 1 ? true : undefined}
                className="relative h-16 w-[112px] shrink-0 lg:h-[84px] lg:w-[152px]"
              >
                <Image
                  src={logo.src}
                  alt={round === 1 ? "" : logo.name}
                  fill
                  sizes="152px"
                  className="object-contain p-4"
                />
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
}
