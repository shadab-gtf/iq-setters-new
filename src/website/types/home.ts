import type { AutomationContent } from "@/website/types/automation";
import type { FaqContent } from "@/website/types/faq";
import type { HeroSectionData } from "@/website/types/hero";
import type { IntegrationsContent } from "@/website/types/integrations";
import type { JourneyContent } from "@/website/types/journey";
import type { SupportContent } from "@/website/types/support";
import type { TechnologyContent } from "@/website/types/technology";

export interface HomeSectionsData {
  automation: AutomationContent;
  journey: JourneyContent;
  integrations: IntegrationsContent;
  technology: TechnologyContent;
  support: SupportContent;
  faq: FaqContent;
}

export interface HomePageData {
  hero: HeroSectionData;
  sections: HomeSectionsData;
}
