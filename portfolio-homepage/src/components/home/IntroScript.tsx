/**
 * Decides, before the first paint, whether the intro plays: on the first visit
 * of a session (sessionStorage) and not with reduced motion. It only sets
 * `data-intro="pending"` on <html>; the server HTML is the complete page, so
 * search engines, no-JS visitors and reduced-motion users see it as is, and
 * nothing in the React tree depends on the decision (no hydration mismatch).
 * <Intro> reads the attribute after mount and takes it from there.
 *
 * Safety net: if the intro never mounts (script error, blocked chunk), the
 * page is revealed after 6 s so it can never stay hidden.
 */
export const INTRO_STORAGE_KEY = "berit-intro-seen";

const script = `(function(){try{var d=document.documentElement;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("${INTRO_STORAGE_KEY}"))return;d.setAttribute("data-intro","pending");setTimeout(function(){if(!window.__introMounted&&d.getAttribute("data-intro")==="pending")d.removeAttribute("data-intro")},6000)}catch(e){}})();`;

export default function IntroScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
