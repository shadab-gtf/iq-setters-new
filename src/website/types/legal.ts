import type { CtaBannerContent } from "@/website/components/common/CtaBanner";
import type { HeroSectionData } from "@/website/types/hero";
import type { SiteLink } from "@/website/types/navigation";

export type LegalIconName =
  | "shield"
  | "refresh"
  | "receipt"
  | "file"
  | "mail"
  | "wallet"
  | "clock"
  | "percent"
  | "calendar"
  | "lock"
  | "user"
  | "arrow"
  | "arrow-up-right";

/** The pieces a legal section is written in, rendered in order. */
export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: readonly string[] }
  /** A highlighted note, e.g. a clause readers must not miss. */
  | { type: "callout"; text: string }
  /** Lettered sub-points, each with its own heading. */
  | { type: "subsections"; items: readonly { title: string; text: string }[] }
  /** Named groups of short items, e.g. the kinds of data collected. */
  | { type: "groups"; items: readonly { title: string; items: readonly string[] }[] }
  /** Labelled contact details; a value with an href is a link. */
  | { type: "details"; items: readonly { label: string; value: string; href?: string }[] };

export interface LegalSection {
  /** Anchor for the contents list and deep links, e.g. /terms-of-use#governing-law. */
  id: string;
  title: string;
  blocks: readonly LegalBlock[];
  link?: SiteLink;
}

export interface LegalDocumentContent {
  /** Names the document region for assistive technology, e.g. "Terms of use". */
  label: string;
  contentsLabel: string;
  /** Large section titles for long policies; compact ones for short clause lists. */
  headings: "compact" | "display";
  intro?: string;
  sections: readonly LegalSection[];
}

export interface LegalHighlights {
  label: string;
  items: readonly { icon: LegalIconName; value: string; description: string }[];
}

export interface PolicyLink {
  icon: LegalIconName;
  title: string;
  description: string;
  href: string;
}

export interface RelatedPoliciesContent {
  accent: string;
  title: string;
  items: readonly PolicyLink[];
}

export interface LegalPageData {
  hero: HeroSectionData;
  highlights?: LegalHighlights;
  document: LegalDocumentContent;
  related: RelatedPoliciesContent;
  contact: CtaBannerContent;
}
