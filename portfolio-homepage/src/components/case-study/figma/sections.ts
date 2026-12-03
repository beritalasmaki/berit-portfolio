import type { Dictionary } from "@/i18n/dictionaries";

/** Section ids of the Figma-layout case study, in page order. */
export const FIGMA_SECTION_IDS = ["situation", "vision", "progress", "design-system", "accessibility", "outcome", "learnings"] as const;

/**
 * The sections with their short labels, for the page nav and the phone dock.
 * A study without a design system or accessibility section (`figma` given)
 * simply has those left out.
 */
export function figmaSections(
  copy: Dictionary["caseStudy"],
  figma?: { designSystem?: unknown; toolShift?: unknown; accessibility?: unknown }
): { id: string; label: string }[] {
  return FIGMA_SECTION_IDS.map((id, i) => ({ id, label: copy.fig.nav[i] })).filter(
    (s) =>
      !figma ||
      (s.id !== "design-system" || figma.designSystem !== undefined || figma.toolShift !== undefined) &&
      (s.id !== "accessibility" || figma.accessibility !== undefined)
  );
}
