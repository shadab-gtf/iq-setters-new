import type { Metadata } from "next";
import LegalPageContent from "@/website/components/legal/LegalPageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Terms of Use | IQ Setters",
  description: "The rules that govern your access to and use of the IQSetters website and services: acceptable use, intellectual property, liability, governing law and changes to these terms.",
};

export default async function TermsOfUsePage() {
  const { terms } = await getWebsiteData();
  return <LegalPageContent data={terms} />;
}
