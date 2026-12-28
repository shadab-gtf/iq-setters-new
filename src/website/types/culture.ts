import type { ImageAsset } from "@/website/types/about";
import type { HeroSectionData } from "@/website/types/hero";
import type { SiteLink } from "@/website/types/navigation";

export interface CulturePhoto extends ImageAsset {
  alt: string;
}

export interface CultureStat {
  value: string;
  label: string;
}

export interface CultureIntroContent {
  accent: string;
  title: string;
  description: string;
  stats: readonly CultureStat[];
  /** The large photo first, then the two stacked beside it. */
  photos: readonly [CulturePhoto, CulturePhoto, CulturePhoto];
}

export interface CultureValue {
  title: string;
  description: string;
}

export interface CultureValuesContent {
  accent: string;
  title: string;
  description: string;
  photo: CulturePhoto;
  values: readonly CultureValue[];
}

export interface MomentCategory {
  id: string;
  label: string;
}

export interface MomentPhoto extends CulturePhoto {
  /** One of the category ids. */
  category: string;
}

export interface MomentsContent {
  accent: string;
  title: string;
  /** Label of the filter that shows every photo. */
  allLabel: string;
  categories: readonly MomentCategory[];
  photos: readonly MomentPhoto[];
}

export interface CareersContent {
  title: string;
  description: string;
  action: SiteLink;
}

export interface CulturePageData {
  hero: HeroSectionData;
  intro: CultureIntroContent;
  values: CultureValuesContent;
  moments: MomentsContent;
  careers: CareersContent;
}
