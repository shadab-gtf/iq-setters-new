import FaqSection from "@/website/components/faq/FaqSection";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import GstSection from "@/website/components/pricing/GstSection";
import ItServicesSection from "@/website/components/pricing/ItServicesSection";
import PlansSection from "@/website/components/pricing/PlansSection";
import type { PricingPageData } from "@/website/types/pricing";

export default function PricingPageContent({ data }: { data: PricingPageData }) {
  const { hero, plans, services, gst, faq } = data;

  return (
    <>
      <HeroSection variant="page" content={hero} />
      <PlansSection content={plans} />
      <ItServicesSection content={services} />
      <GstSection content={gst} />
      <FaqSection content={faq} />
      {/* Text and card reveals and smooth scrolling, same as the other pages. */}
      <ScrollEnhancements />
    </>
  );
}
