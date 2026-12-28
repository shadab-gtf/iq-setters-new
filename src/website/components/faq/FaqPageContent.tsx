import CtaBanner from "@/website/components/common/CtaBanner";
import { FaqBrowser } from "@/website/components/faq/FaqBrowser";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import type { FaqPageData } from "@/website/types/faqPage";

const CONTACT_ID = "faq-contact";

export default function FaqPageContent({ data }: { data: FaqPageData }) {
  return (
    <>
      <HeroSection variant="page" content={data.hero} />
      <section aria-label="Frequently asked questions" className="bg-white py-[clamp(48px,6vw,80px)]">
        <FaqBrowser content={data.browser} contactId={CONTACT_ID} />
      </section>
      <CtaBanner id={CONTACT_ID} content={data.contact} className="bg-white pt-[clamp(24px,3vw,40px)] pb-[clamp(60px,8.33vw,120px)]" />
      <ScrollEnhancements />
    </>
  );
}
