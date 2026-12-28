import type { Metadata } from "next";
import CulturePageContent from "@/website/components/culture/CulturePageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Work Culture | IQ Setters",
  description:
    "Life at iQSetters: how the team works together, the values we share every day, and the moments we celebrate across our Noida, Gurgaon and Edinburgh offices.",
};

export default async function WorkCulturePage() {
  const { culture } = await getWebsiteData();
  return <CulturePageContent data={culture} />;
}
