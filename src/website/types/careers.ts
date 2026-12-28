import type { HeroSectionData } from "@/website/types/hero";

export type CareersIconName = "trophy" | "growth" | "rocket" | "location" | "briefcase" | "arrow" | "phone" | "close" | "check" | "clock";

export interface ExpectItem {
  icon: CareersIconName;
  title: string;
  description: string;
}

export interface ExpectContent {
  accent: string;
  title: string;
  description: string;
  items: readonly ExpectItem[];
}

export interface RoleDepartment {
  id: string;
  label: string;
}

export interface OpenRole {
  id: string;
  title: string;
  /** A RoleDepartment id. */
  department: string;
  location: string;
  experience: string;
  /** Employment type shown in the description sheet, such as "Full-time". */
  type: string;
  details: RoleDetails;
}

export interface RoleDetails {
  /** One or two paragraphs that open the description. */
  about: readonly string[];
  responsibilities: readonly string[];
  requirements: readonly string[];
  niceToHave?: readonly string[];
}

/** Labels for the job-description sheet, shared by every role. */
export interface RoleDetailLabels {
  /** Cue shown on a card before its arrow. */
  cue: string;
  responsibilities: string;
  requirements: string;
  niceToHave: string;
  perksTitle: string;
  perks: readonly string[];
  summaryTitle: string;
  location: string;
  experience: string;
  type: string;
  apply: string;
  close: string;
}

export interface RolesContent {
  accent: string;
  title: string;
  allLabel: string;
  departments: readonly RoleDepartment[];
  roles: readonly OpenRole[];
  openApplication: { title: string; description: string; action: string };
  emptyMessage: string;
  detail: RoleDetailLabels;
}

export interface ApplicationContent {
  accent: string;
  title: string;
  description: string;
  contact: { label: string; phone: string };
  /** Shown in the role select after the open roles, for an open application. */
  openRoleLabel: string;
  experienceOptions: readonly string[];
  success: { title: string; description: string; again: string };
}

export interface CareersPageData {
  hero: HeroSectionData;
  expect: ExpectContent;
  roles: RolesContent;
  application: ApplicationContent;
}
