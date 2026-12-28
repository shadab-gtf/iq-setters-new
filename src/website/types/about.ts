import type { FaqContent } from "@/website/types/faq";
import type { HeroSectionData } from "@/website/types/hero";
import type { SiteLink } from "@/website/types/navigation";
import type { TechnologyContent } from "@/website/types/technology";

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
}

export interface ClientLogo extends ImageAsset {
  name: string;
}

export interface ClientsContent {
  accent: string;
  title: string;
  description: string;
  /** Shown in two scrolling rows; the second row runs in reverse order. */
  logos: readonly ClientLogo[];
}

export interface ValueCardItem {
  title: string;
  description: string;
  icon: string;
}

export interface ValuesContent {
  accent: string;
  title: string;
  description: string;
  items: readonly ValueCardItem[];
}

export interface MissionValue {
  title: string;
  description: string;
  icon: ImageAsset;
}

export interface MissionContent {
  accent: string;
  title: string;
  description: string;
  values: readonly MissionValue[];
  action: SiteLink;
}

export interface TeamMember {
  name: string;
  role: string;
  photo: ImageAsset;
  /** CSS object-position for the photo crop. Defaults to centre. */
  focus?: string;
}

export interface TeamContent {
  title: string;
  accent: string;
  description: string;
  members: readonly TeamMember[];
}

export interface AboutPageData {
  hero: HeroSectionData;
  technology: TechnologyContent;
  clients: ClientsContent;
  values: ValuesContent;
  mission: MissionContent;
  team: TeamContent;
  faq: FaqContent;
}
