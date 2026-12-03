import type { ReactNode } from "react";
import HomeBackdrop, { type BackdropPage } from "./HomeBackdrop";

/**
 * The page frame from Figma: cream ground with contour lines and orbs, and
 * the content in one rounded translucent panel (1280 max, radius 56,
 * padding 56/56/72/56 on desktop; 22/22/38/22 on a phone).
 */
export default function HomeShell({ children, page = "home" }: { children: ReactNode; page?: BackdropPage }) {
  return (
    <div className="home-page relative isolate overflow-x-clip bg-[#fffaf4] px-[clamp(12px,5.56vw,80px)] py-[clamp(36px,5vw,72px)] max-lg:pb-[calc(clamp(36px,5vw,72px)+96px)]">
      <HomeBackdrop page={page} />
      <div
        className="home-panel mx-auto flex max-w-[1280px] flex-col gap-[clamp(72px,6.67vw,96px)] rounded-[clamp(32px,3.89vw,56px)] border border-rule-strong px-[clamp(22px,3.89vw,56px)] pb-[clamp(38px,5vw,72px)] pt-[clamp(22px,3.89vw,56px)]"
      >
        {children}
      </div>
    </div>
  );
}
