import type { ComponentProps } from "react";

import { Automation } from "@/components/sections/automation";
import { Faq } from "@/components/sections/faq";
import { Integrations } from "@/components/sections/integrations";
import { LeadJourney } from "@/components/sections/lead-journey";
import { ScrollEnhancements } from "@/components/sections/scroll-enhancements";
import { Support } from "@/components/sections/support";
import { TrustedTechnology } from "@/components/sections/trusted-technology";
import type { AutomationContent } from "@/types/landing";

interface LandingProps {
  automation: AutomationContent;
  journey: ComponentProps<typeof LeadJourney>["content"];
  integrations: ComponentProps<typeof Integrations>["content"];
  technology: ComponentProps<typeof TrustedTechnology>["content"];
  support: ComponentProps<typeof Support>["content"];
  faq: ComponentProps<typeof Faq>["content"];
}

export function Landing({ automation, journey, integrations, technology, support, faq }: LandingProps) {
  return (
    <>
      <Automation content={automation} />
      <LeadJourney content={journey} />
      <Integrations content={integrations} />
      <TrustedTechnology content={technology} />
      <Support content={support} />
      <Faq content={faq} />
      <ScrollEnhancements />
    </>
  );
}
