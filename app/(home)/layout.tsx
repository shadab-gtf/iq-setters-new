import type { ReactNode } from "react";
import { Hero } from "@/components/sections/hero";
import { SiteFooter } from "@/components/sections/site-footer";
import { ButtonLink } from "@/components/ui/button-link";
import { PageScrollbar } from "@/components/ui/page-scrollbar";
import { heroContent } from "@/lib/api/landing-content";
import { footerContent } from "@/lib/api/lower-content";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ButtonLink href="#main" animateLabel={false} className="fixed top-4 left-[var(--figma-gutter)] z-50 -translate-y-[200%] focus:translate-y-0">Skip to content</ButtonLink>
      <PageScrollbar />
      <main id="main" tabIndex={-1} className="scroll-mt-4">
        <Hero content={heroContent} />
        {children}
      </main>
      <SiteFooter content={footerContent} />
    </>
  );
}
