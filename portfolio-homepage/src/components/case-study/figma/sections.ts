import type { Dictionary } from "@/i18n/dictionaries";

/** Section ids of the Figma-layout case study, in page order. */
export const FIGMA_SECTION_IDS = ["situation", "vision", "progress", "design-system", "accessibility", "outcome", "learnings"] as const;

/** The sections with their short labels, for the page nav and the phone dock. */
export function figmaSections(copy: Dictionary["caseStudy"]): { id: string; label: string }[] {
  return FIGMA_SECTION_IDS.map((id, i) => ({ id, label: copy.fig.nav[i] }));
}
