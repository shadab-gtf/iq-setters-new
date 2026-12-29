import type { SuggestionLink } from "@/website/types/comingSoon";
import type { SiteLink } from "@/website/types/navigation";

export interface NotFoundContent {
  /** Read out instead of the large "404" figure. */
  codeLabel: string;
  title: string;
  /** Shown before the address the visitor asked for. */
  addressLead: string;
  description: string;
  primary: SiteLink;
  secondary: SiteLink;
  suggestionsTitle: string;
  suggestions: readonly SuggestionLink[];
}
