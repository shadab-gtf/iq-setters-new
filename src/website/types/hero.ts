import type { SiteLink } from "@/website/types/navigation";

export interface HeroSectionData {
  eyebrow: string;
  title: { start: string; accent: string; end: string };
  description: string;
  metrics: readonly { value: string; label: string }[];
  actions: { demo: SiteLink; explore: SiteLink };
}
