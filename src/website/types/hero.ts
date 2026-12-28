import type { SiteLink } from "@/website/types/navigation";

export interface HeroSectionData {
  eyebrow: string;
  /** `afterAccent` sits right after the red accent in the default colour, e.g. a comma. */
  title: { start: string; accent: string; afterAccent?: string; end: string };
  description: string;
  /** Optional: inner pages usually leave these out. */
  metrics?: readonly { value: string; label: string }[];
  actions?: { demo: SiteLink; explore: SiteLink };
}
