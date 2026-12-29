import ValuesSection from "@/website/components/about/ValuesSection";
import AutomationSection from "@/website/components/automation/AutomationSection";
import FaqSection from "@/website/components/faq/FaqSection";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import IntegrationsSection from "@/website/components/integrations/IntegrationsSection";
import BookingFlowSection from "@/website/components/products/BookingFlowSection";
import PartnerSection from "@/website/components/products/PartnerSection";
import SupportSection from "@/website/components/support/SupportSection";
import TrustedTechnologySection from "@/website/components/trusted-technology/TrustedTechnologySection";
import type { PostSalesPageData } from "@/website/types/products";

export default function PostSalesPageContent({ data }: { data: PostSalesPageData }) {
  return (
    <>
      <HeroSection variant="page" content={data.hero} />
      <BookingFlowSection content={data.booking} />
      <AutomationSection content={data.automation} compactTop />
      <IntegrationsSection content={data.integrations} />
      <ValuesSection content={data.values} tone="blush" />
      <PartnerSection content={data.partner} />
      <TrustedTechnologySection content={data.technology} />
      <SupportSection content={data.support} />
      <FaqSection content={data.faq} />
      <ScrollEnhancements />
    </>
  );
}
