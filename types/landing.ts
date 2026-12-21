import type { StaticImageData } from "next/image";

export interface SiteLink {
  label: string;
  href: string;
}

export interface HeroContent {
  eyebrow: string;
  title: { start: string; accent: string; end: string };
  description: string;
  metrics: readonly { value: string; label: string }[];
  navigation: readonly SiteLink[];
  actions: { demo: SiteLink; explore: SiteLink; schedule: SiteLink };
}

export interface AutomationContent {
  accent: string;
  title: string;
  description: string;
  phone: StaticImageData;
  features: readonly AutomationFeature[];
}

export interface AutomationFeature {
  label: string;
  title: readonly [string, string];
  icon: "automation" | "calendar" | "call" | "admin";
  surface: "warm" | "blush";
}
