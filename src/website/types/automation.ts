import type { StaticImageData } from "next/image";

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
