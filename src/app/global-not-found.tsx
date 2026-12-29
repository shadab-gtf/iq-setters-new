import type { Metadata, Viewport } from "next";
import { NotFoundView } from "@/website/components/common/NotFoundView";
import { RootDocument } from "@/website/components/common/RootDocument";
import { SiteChrome } from "@/website/components/common/SiteChrome";
import { colors } from "@/website/constants/tokens";
import { siteMetadata } from "@/website/services/siteMetadata";
import { getWebsiteData } from "@/website/services/websiteService";

import "./globals.css";

export const metadata: Metadata = {
  ...siteMetadata,
  title: "Page not found | IQ Setters",
  description: "There is no page at this address. Go back to the IQSetters home page or try the blog, FAQs or contact.",
};

export const viewport: Viewport = { themeColor: colors.page };

/**
 * The 404 for addresses that match no page. It renders on its own, outside every layout, so it isn't shipped inside
 * every other page the way a root not-found.tsx is; that's why it draws the full document and site frame itself.
 * notFound() inside a page uses app/(website)/not-found.tsx instead.
 */
export default async function GlobalNotFound() {
  const { header, footer, notFound } = await getWebsiteData();

  return (
    <RootDocument>
      <SiteChrome header={header} footer={footer}>
        <NotFoundView content={notFound} />
      </SiteChrome>
    </RootDocument>
  );
}
