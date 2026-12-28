import type { SiteLink } from "@/website/types/navigation";

export interface TechnologyStat {
  value: string;
  label: string;
  description?: string;
  artwork?: { src: string; width: number; height: number };
}

export interface TechnologyContent {
  accent: string;
  title: string;
  description: string;
  stats: readonly TechnologyStat[];
  /** Optional call to action below the cards. */
  action?: SiteLink;
}
