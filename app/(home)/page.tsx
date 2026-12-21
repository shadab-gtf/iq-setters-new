import { Landing } from "@/components/sections/landing";
import { automationContent } from "@/lib/api/landing-content";
import { integrationsContent, journeyContent } from "@/lib/api/journey-content";
import { faqContent, supportContent, technologyContent } from "@/lib/api/lower-content";

export default function HomePage() {
  return (
    <Landing
      automation={automationContent}
      journey={journeyContent}
      integrations={integrationsContent}
      technology={technologyContent}
      support={supportContent}
      faq={faqContent}
    />
  );
}
