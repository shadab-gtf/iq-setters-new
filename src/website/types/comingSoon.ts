import type { SiteLink } from "@/website/types/navigation";

export type SuggestionLink = SiteLink & { description: string };

export interface ComingSoonPage {
  /** The page's final address, e.g. "/products/hrms". */
  href: string;
  /** What the page will be about, e.g. "HRMS"; used in the heading and the browser tab. */
  name: string;
  /** One or two plain sentences on what it will cover. */
  summary: string;
}

export interface ComingSoonContent {
  eyebrow: string;
  /** The heading, with `{name}` replaced by the page's name. */
  title: string;
  /** Shown under every page's own summary. */
  note: string;
  primary: SiteLink;
  secondary: SiteLink;
  suggestionsTitle: string;
  suggestions: readonly SuggestionLink[];
  pages: readonly ComingSoonPage[];
  pricing: ComingSoonPage;
}
