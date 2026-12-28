import type { CtaBannerContent } from "@/website/components/common/CtaBanner";
import type { HeroSectionData } from "@/website/types/hero";

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface FaqCategory {
  /** Used for the section anchor, e.g. /faqs#plans-and-pricing. */
  id: string;
  title: string;
  items: readonly FaqEntry[];
}

export interface FaqBrowserContent {
  searchLabel: string;
  searchPlaceholder: string;
  searchAction: string;
  navLabel: string;
  categories: readonly FaqCategory[];
  noResults: { title: string; description: string };
}

export interface FaqPageData {
  hero: HeroSectionData;
  browser: FaqBrowserContent;
  contact: CtaBannerContent;
}
