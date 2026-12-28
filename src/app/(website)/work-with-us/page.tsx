import type { Metadata } from "next";
import CareersPageContent from "@/website/components/careers/CareersPageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Careers | IQ Setters",
  description:
    "Build a career that matters at iQSetters. See open roles in engineering, design, sales, marketing and support, and apply online with your CV.",
};

export default async function WorkWithUsPage() {
  const { careers } = await getWebsiteData();
  return <CareersPageContent data={careers} />;
}
