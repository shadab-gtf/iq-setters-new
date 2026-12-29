import CtaBanner from "@/website/components/common/CtaBanner";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import { LegalDocument } from "@/website/components/legal/LegalDocument";
import { LegalHighlights } from "@/website/components/legal/LegalHighlights";
import { LegalIcon } from "@/website/components/legal/LegalIcon";
import { RelatedPolicies } from "@/website/components/legal/RelatedPolicies";
import type { LegalPageData } from "@/website/types/legal";

/** Shared layout for legal pages: hero, optional key terms, numbered document, links to the other policies, and a contact banner. */
export default function LegalPageContent({ data }: { data: LegalPageData }) {
  return (
    <>
      <HeroSection variant="page" content={data.hero} />
      {data.highlights && <LegalHighlights content={data.highlights} />}
      <LegalDocument content={data.document} />
      <RelatedPolicies content={data.related} />
      <CtaBanner
        id="legal-contact"
        content={data.contact}
        icon={<LegalIcon name="mail" className="size-[clamp(26px,2.2vw,32px)]" />}
        className="bg-white pt-[clamp(16px,2vw,24px)] pb-[clamp(60px,8.33vw,120px)]"
      />
      <ScrollEnhancements />
    </>
  );
}
