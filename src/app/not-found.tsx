import type { Metadata } from "next";
import { NotFoundView } from "@/website/components/common/NotFoundView";
import { SiteChrome } from "@/website/components/common/SiteChrome";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Page not found | IQ Setters",
  description: "There is no page at this address. Go back to the IQSetters home page or try pricing, the blog, FAQs or contact.",
};

/** Every unknown address, and every notFound() in the site, lands here: inside the normal site frame. */
export default async function NotFound() {
  const { header, footer, notFound } = await getWebsiteData();

  return (
    <SiteChrome header={header} footer={footer}>
      <NotFoundView content={notFound} />
    </SiteChrome>
  );
}
