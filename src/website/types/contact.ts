import type { HeroSectionData } from "@/website/types/hero";
import type { SiteLink } from "@/website/types/navigation";

export type ContactIconName = "mail" | "headset" | "phone" | "building" | "pin" | "arrow" | "external" | "check";

export interface SectionIntro {
  /** Red first line of the heading. */
  accent: string;
  title: string;
  description: string;
}

export interface ContactChannel {
  icon: ContactIconName;
  title: string;
  description?: string;
  /** Rows of reachable details, e.g. an email, or a country label with its phone numbers. */
  lines: readonly { label?: string; links: readonly SiteLink[] }[];
  action: SiteLink;
}

export interface ContactChannelsContent extends SectionIntro {
  items: readonly ContactChannel[];
}

export interface ContactMessageContent extends SectionIntro {
  points: readonly string[];
  topics: readonly string[];
  submit: string;
  success: { title: string; description: string; again: string };
}

export interface ContactOffice {
  icon: ContactIconName;
  city: string;
  badge: string;
  address: string;
  /** The main office gets a tinted card. */
  primary?: boolean;
}

export interface ContactOfficesContent extends SectionIntro {
  directionsLabel: string;
  items: readonly ContactOffice[];
}

export interface ContactPageData {
  hero: HeroSectionData;
  channels: ContactChannelsContent;
  message: ContactMessageContent;
  offices: ContactOfficesContent;
}
