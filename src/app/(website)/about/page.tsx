import type { Metadata } from "next";
import AboutPageContent from "@/website/components/about/AboutPageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "About Us | IQ Setters",
  description:
    "Since 2019, IQSetters has helped builders, developers and real estate sales organizations standardize lead management and post-sales execution.",
};

export default async function AboutPage() {
  const { about } = await getWebsiteData();
  return <AboutPageContent data={about} />;
}
