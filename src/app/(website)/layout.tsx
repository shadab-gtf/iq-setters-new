import type { ReactNode } from "react";
import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import FooterSection from "@/website/components/common/footer/FooterSection";
import Header from "@/website/components/common/header/Header";
import { PageScrollbar } from "@/website/components/common/PageScrollbar";
import { getWebsiteData } from "@/website/services/websiteService";

export default async function WebsiteLayout({ children }: { children: ReactNode }) {
  const { header, footer } = await getWebsiteData();

  return (
    <>
      <ButtonLink href="#main" animateLabel={false} className="fixed top-4 left-[var(--figma-gutter)] z-50 -translate-y-[200%] focus:translate-y-0">Skip to content</ButtonLink>
      <PageScrollbar />
      <div className="relative">
        <Header {...header} />
        <main id="main" tabIndex={-1} className="website-main scroll-mt-4">
          {children}
        </main>
      </div>
      <FooterSection content={footer} />
    </>
  );
}
