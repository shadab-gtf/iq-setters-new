import type { FaqContent } from "@/website/types/faq";
import type { HeroSectionData } from "@/website/types/hero";
import type { SiteLink } from "@/website/types/navigation";

export type PricingIconName =
  | "check"
  | "arrow"
  | "globe"
  | "phone"
  | "cart"
  | "chart"
  | "search"
  | "moon"
  | "receipt";

export interface PricingFee {
  label: string;
  amount: string;
}

/**
 * `standard` cards sit three to a row; `featured` (the recommended plan) and
 * `custom` (quoted plans) take half a row each and lay out in two columns.
 */
export type PricingTier = "standard" | "featured" | "custom";

export interface PricingPlan {
  name: string;
  tier: PricingTier;
  /** Small label beside the name, e.g. "Best value". */
  badge?: string;
  seats: string;
  /** Display price, e.g. "₹10,000" or "On request". */
  price: string;
  /** Billing period shown after the price, e.g. "month". */
  period?: string;
  note: string;
  features: readonly string[];
  fees: readonly PricingFee[];
  action: SiteLink;
}

export interface PlansContent {
  /** Section heading for screen readers; the design shows the cards straight away. */
  title: string;
  plans: readonly PricingPlan[];
  footnote: string;
}

export interface ItServiceItem {
  title: string;
  icon: PricingIconName;
  points: readonly string[];
  action: SiteLink;
}

export interface ItServicesContent {
  accent: string;
  title: string;
  description: string;
  items: readonly ItServiceItem[];
}

export interface GstContent {
  title: string;
  description: string;
  /** Before and after figures; `highlight` marks the one to draw the eye to. */
  comparison: readonly { label: string; amount: string; highlight?: boolean }[];
}

export interface PricingPageData {
  hero: HeroSectionData;
  plans: PlansContent;
  services: ItServicesContent;
  gst: GstContent;
  faq: FaqContent;
}
