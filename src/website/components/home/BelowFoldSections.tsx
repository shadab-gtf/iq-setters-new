import AutomationSection from "@/website/components/automation/AutomationSection";
import FaqSection from "@/website/components/faq/FaqSection";
import IntegrationsSection from "@/website/components/integrations/IntegrationsSection";
import LeadJourneySection from "@/website/components/lead-journey/LeadJourneySection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import SupportSection from "@/website/components/support/SupportSection";
import TrustedTechnologySection from "@/website/components/trusted-technology/TrustedTechnologySection";
import type { HomeSectionsData } from "@/website/types/home";

export default function BelowFoldSections({ automation, journey, integrations, technology, support, faq }: HomeSectionsData) {
  return (
    <>
      <AutomationSection content={automation} />
      <LeadJourneySection content={journey} />
      <IntegrationsSection content={integrations} />
      <TrustedTechnologySection content={technology} />
      <SupportSection content={support} />
      <FaqSection content={faq} />
      <ScrollEnhancements />
    </>
  );
}
