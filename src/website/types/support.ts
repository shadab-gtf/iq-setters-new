import type { SiteLink } from "@/website/types/navigation";

export interface SupportContent {
  eyebrow: string;
  accent: string;
  title: string;
  description: readonly string[];
  email: SiteLink;
  phone: SiteLink;
}
