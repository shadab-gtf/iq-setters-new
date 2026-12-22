import "server-only";

import { cache } from "react";
import type { WebsiteData } from "@/website/types/website";
import { headerContent, footerContent } from "./data/layoutData";
import { automationContent, heroContent } from "./home/data/homeData";
import { integrationsContent, journeyContent } from "./home/data/journeyData";
import { faqContent, supportContent, technologyContent } from "./home/data/sectionData";

export const getWebsiteData = cache(async (): Promise<WebsiteData> => {
  return {
    header: headerContent,
    footer: footerContent,
    home: {
      hero: heroContent,
      sections: {
        automation: automationContent,
        journey: journeyContent,
        integrations: integrationsContent,
        technology: technologyContent,
        support: supportContent,
        faq: faqContent,
      },
    },
  };
});
