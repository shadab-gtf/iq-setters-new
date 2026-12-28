import type { Metadata } from "next";
import PricingPageContent from "@/website/components/pricing/PricingPageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Pricing | IQ Setters",
  description:
    "IQSetters real estate CRM plans from ₹10,000 a month for up to 5 users, with setup, training and a dedicated account manager included. IT services quoted per project.",
};

export default async function PricingPage() {
  const { pricing } = await getWebsiteData();
  return <PricingPageContent data={pricing} />;
}
