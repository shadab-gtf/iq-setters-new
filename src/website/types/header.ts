import type { SiteLink } from "@/website/types/navigation";

export type MegaMenuIcon =
  | "platform" | "funnel" | "key" | "mobile" | "people" | "message"
  | "buildings" | "developer" | "agency" | "partners" | "code"
  | "blog" | "chart" | "question" | "receipt"
  | "info" | "target" | "verify" | "team" | "culture" | "work" | "life" | "mail";

export interface MegaMenuLink extends SiteLink {
  description: string;
  icon: MegaMenuIcon;
}

export interface MegaMenuGroup {
  label: string;
  links: readonly MegaMenuLink[];
}

export interface MegaMenuPromo {
  title: string;
  description: string;
  action: SiteLink;
  tone?: "crimson";
}

export interface MegaMenuContent {
  id: string;
  groups: readonly MegaMenuGroup[];
  promo?: MegaMenuPromo;
}

export interface NavigationMenu {
  label: string;
  menu: MegaMenuContent;
}

export type HeaderNavigationItem = SiteLink | NavigationMenu;

export interface HeaderProps {
  homeHref: string;
  navigation: readonly HeaderNavigationItem[];
  schedule: SiteLink;
}
