/**
 * The decoration behind the panel, from the Figma frames: contour lines that
 * run down the whole page (orange and ink, at low opacity) and large soft
 * orange orbs (7 %, 110 px blur). Purely decorative, behind the content.
 * The contour artwork is a tall image, repeated if the page is taller.
 */
const DESKTOP_ORBS = [128, 1221, 2313, 3407, 4499]; // y in px; x alternates left/right
const MOBILE_ORBS = [138, 1035, 1933, 2830, 3726, 4626, 5522, 6418, 7317];

export default function HomeBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="home-contours absolute inset-0" />
      <div className="hidden md:block">
        {DESKTOP_ORBS.map((y, i) => (
          <span key={y} className="home-orb absolute h-[520px] w-[520px] rounded-full" style={{ top: y, left: i % 2 === 0 ? "-21.67%" : "78.33%" }} />
        ))}
      </div>
      <div className="md:hidden">
        {MOBILE_ORBS.map((y, i) => (
          <span key={y} className="home-orb absolute h-[240px] w-[240px] rounded-full" style={{ top: y, left: i % 2 === 0 ? "-36.9%" : "63.1%" }} />
        ))}
      </div>
    </div>
  );
}
