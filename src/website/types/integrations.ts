import type { SiteLink } from "@/website/types/navigation";

export interface IntegrationsContent {
  accent: string;
  title: string;
  description: string;
  platforms: readonly string[];
  closingDescription: string;
  action: SiteLink;
}
