import type { Metadata } from "next";
import LegalPageContent from "@/website/components/legal/LegalPageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy | IQ Setters",
  description: "How IQSetters subscription fees, payment terms, invoicing, late payments, downgrades and taxes work, and when fees are non-refundable.",
};

export default async function RefundPolicyPage() {
  const { refund } = await getWebsiteData();
  return <LegalPageContent data={refund} />;
}
