import type { Metadata } from "next";
import { ComingSoonView } from "@/website/components/common/ComingSoonView";
import PricingPageContent from "@/website/components/pricing/PricingPageContent";
import { comingSoonMetadata } from "@/website/services/comingSoonMetadata";
import { comingSoonContent } from "@/website/services/data/comingSoonData";
import { pageLaunch } from "@/website/services/data/launchFlags";
import { getWebsiteData } from "@/website/services/websiteService";

const pricingMetadata: Metadata = {
  title: "Pricing | IQ Setters",
  description:
    "IQSetters real estate CRM plans from ₹10,000 a month for up to 5 users, with setup, training and a dedicated account manager included. IT services quoted per project.",
};

// The pricing page is built; it shows "coming soon" until `pageLaunch.pricing` is turned on.
export const metadata: Metadata = pageLaunch.pricing ? pricingMetadata : comingSoonMetadata(comingSoonContent.pricing);

export default async function PricingPage() {
  const { pricing, comingSoon } = await getWebsiteData();
  if (!pageLaunch.pricing) return <ComingSoonView content={comingSoon} page={comingSoon.pricing} />;
  return <PricingPageContent data={pricing} />;
}
