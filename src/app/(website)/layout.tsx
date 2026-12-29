import type { ReactNode } from "react";
import { SiteChrome } from "@/website/components/common/SiteChrome";
import { getWebsiteData } from "@/website/services/websiteService";

export default async function WebsiteLayout({ children }: { children: ReactNode }) {
  const { header, footer } = await getWebsiteData();

  return (
    <SiteChrome header={header} footer={footer}>
      {children}
    </SiteChrome>
  );
}
