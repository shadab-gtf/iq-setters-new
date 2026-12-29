import type { AutomationContent } from "@/website/types/automation";
import type { ValuesContent } from "@/website/types/about";
import type { FaqContent } from "@/website/types/faq";
import type { HeroSectionData } from "@/website/types/hero";
import type { IntegrationsContent } from "@/website/types/integrations";
import type { SiteLink } from "@/website/types/navigation";
import type { SupportContent } from "@/website/types/support";
import type { TechnologyContent } from "@/website/types/technology";

/** Colours a status value: green for done, amber for waiting, otherwise the normal text colour. */
export type StatusTone = "positive" | "pending";

export interface RecordStatus {
  label: string;
  value: string;
  tone?: StatusTone;
}

/** One step of the post-sales process, with the sample record that step produces. */
export interface BookingStage {
  title: string;
  summary: string;
  module: string;
  badge: string;
  heading: string;
  description: string;
  /** A short "what's switched on" line under the description. */
  status: string;
  record: {
    title: string;
    state: string;
    fields: readonly { label: string; value: string }[];
    checks: readonly RecordStatus[];
    stageLabel: string;
    note: string;
  };
}

export interface BookingFlowContent {
  accent: string;
  title: string;
  description: string;
  /** Read out with the step number, e.g. "Step". */
  stepLabel: string;
  stages: readonly BookingStage[];
}

/** The small illustration at the top of each partner card. Its words are sample UI text. */
export type PartnerArt =
  | { kind: "growth"; flowLabel: string; chip: string; cursor: string }
  | { kind: "workflow"; code: readonly string[]; chip: string }
  | { kind: "team"; message: string; reply: string; avatars: readonly string[] }
  | { kind: "modules"; modules: readonly string[]; cursor: string };

export interface PartnerCard {
  title: string;
  description: string;
  art: PartnerArt;
}

export interface PartnerContent {
  accent: string;
  title: string;
  description: string;
  cards: readonly PartnerCard[];
}

export type ProductIconName = "capture" | "handshake" | "people" | "chat";

export type ProductPreview =
  | { kind: "rows"; rows: readonly RecordStatus[] }
  | { kind: "checklist"; items: readonly { label: string; done: boolean }[] }
  | { kind: "chips"; items: readonly string[] }
  | { kind: "chat"; messages: readonly { text: string; from: "customer" | "business" }[] };

export interface ProductCard {
  name: string;
  tag: string;
  description: string;
  icon: ProductIconName;
  /** "mint" for WhatsApp's green card. */
  tone?: "mint";
  preview: ProductPreview;
  link: SiteLink;
}

export interface ProductSuiteContent {
  accent: string;
  title: string;
  description: string;
  products: readonly ProductCard[];
}

export interface ProductsPageData {
  hero: HeroSectionData;
  suite: ProductSuiteContent;
  faq: FaqContent;
}

export interface PostSalesPageData {
  hero: HeroSectionData;
  booking: BookingFlowContent;
  automation: AutomationContent;
  integrations: IntegrationsContent;
  values: ValuesContent;
  partner: PartnerContent;
  technology: TechnologyContent;
  support: SupportContent;
  faq: FaqContent;
}
