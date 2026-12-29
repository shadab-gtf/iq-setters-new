import type { Metadata } from "next";
import LegalPageContent from "@/website/components/legal/LegalPageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Privacy Policy | IQ Setters",
  description: "What personal information IQSetters collects through its website and the IQ-Caller/IQ-LMS app, how it is used and protected, and how to raise a privacy concern.",
};

export default async function PrivacyPolicyPage() {
  const { privacy } = await getWebsiteData();
  return <LegalPageContent data={privacy} />;
}
