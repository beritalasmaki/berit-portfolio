/**
 * The decoration behind the panel, from the Figma frames: contour lines that
 * run down the whole page (orange and ink, at low opacity) and large soft
 * orange orbs (7 %, 110 px blur). Purely decorative, behind the content.
 * The contour artwork is a tall image, repeated if the page is taller.
 */
import Drifter, { type DrifterKind } from "./Drifter";

// Hand-drawn marks, from the Figma frames: [kind, x (% of page width), y (px), Figma rotation in degrees].
// Figma rotates counter-clockwise, CSS clockwise, hence the sign flip below.
type Mark = [DrifterKind, number, number, number];
const L = -79 / 14.4;
const R = 1281 / 14.4;
const ML = -104 / 3.9;
const MR = 256 / 3.9;

// Each page has its own marks and orbs in Figma (they follow that page's height).
// Orbs: y in px; x alternates left/right.
const PAGES = {
  home: {
    desktop: [["flower", L, 533, -6], ["heart", R, 1643, 4], ["star", L, 2668, -6], ["drop", R, 3692, 4], ["flower", L, 4717, -6]] as Mark[],
    mobile: [["flower", ML, 996, -6], ["heart", MR, 2955, 4], ["star", ML, 4824, -6], ["drop", MR, 6694, 4]] as Mark[],
    desktopOrbs: [128, 1221, 2313, 3407, 4499],
    mobileOrbs: [138, 1035, 1933, 2830, 3726, 4626, 5522, 6418, 7317],
  },
  about: {
    desktop: [["flower", L, 533, -6], ["heart", R, 1632, 4], ["star", L, 2653, -6], ["drop", R, 3674, 4], ["flower", L, 4695, -6]] as Mark[],
    mobile: [["flower", ML, 881, -6], ["heart", MR, 2607, 4], ["star", ML, 4258, -6], ["drop", MR, 5910, 4]] as Mark[],
    desktopOrbs: [221, 2099, 3977],
    mobileOrbs: [212, 1587, 2962, 4337, 5712],
  },
  // Figma has only a desktop frame for the blog index; the phone reuses the About spacing.
  blog: {
    desktop: [["flower", L, 532, -6], ["heart", R, 1627, 4], ["star", L, 2645, -6], ["drop", R, 3663, 4], ["flower", L, 4681, -6]] as Mark[],
    mobile: [["flower", ML, 881, -6], ["heart", MR, 2607, 4], ["star", ML, 4258, -6]] as Mark[],
    desktopOrbs: [220, 2093, 3965],
    mobileOrbs: [212, 1587, 2962, 4337],
  },
};
export type BackdropPage = keyof typeof PAGES;

export default function HomeBackdrop({ page = "home" }: { page?: BackdropPage }) {
  const { desktop, mobile, desktopOrbs, mobileOrbs } = PAGES[page];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="home-contours absolute inset-0" />
      <div className="hidden md:block">
        {desktopOrbs.map((y, i) => (
          <span key={y} className="home-orb absolute h-[520px] w-[520px] rounded-full" style={{ top: y, left: i % 2 === 0 ? "-21.67%" : "78.33%" }} />
        ))}
        {desktop.map(([kind, x, y, rot], i) => (
          <Drifter key={i} kind={kind} className="absolute" style={{ left: `${x}%`, top: y - 10, transformOrigin: "0 0", transform: `rotate(${-rot}deg)` }} />
        ))}
      </div>
      <div className="md:hidden">
        {mobileOrbs.map((y, i) => (
          <span key={y} className="home-orb absolute h-[240px] w-[240px] rounded-full" style={{ top: y, left: i % 2 === 0 ? "-36.9%" : "63.1%" }} />
        ))}
        {mobile.map(([kind, x, y, rot], i) => (
          <Drifter key={i} kind={kind} className="absolute" style={{ left: `${x}%`, top: y - 10, transformOrigin: "0 0", transform: `rotate(${-rot}deg)` }} />
        ))}
      </div>
    </div>
  );
}
