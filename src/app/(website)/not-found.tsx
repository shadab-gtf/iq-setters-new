import type { Metadata } from "next";
import { NotFoundView } from "@/website/components/common/NotFoundView";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Page not found | IQ Setters",
  description: "There is no page at this address. Go back to the IQSetters home page or try the blog, FAQs or contact.",
};

/**
 * Every unknown address (the catch-all route sends them here) and every notFound() in the site.
 * The site layout already draws the header and footer around it.
 */
export default async function NotFound() {
  const { notFound } = await getWebsiteData();
  return <NotFoundView content={notFound} />;
}
