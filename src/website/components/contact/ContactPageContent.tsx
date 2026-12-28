import { ContactChannelsSection, ContactMessageSection, ContactOfficesSection } from "@/website/components/contact/ContactSections";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import type { ContactPageData } from "@/website/types/contact";

export default function ContactPageContent({ data }: { data: ContactPageData }) {
  return (
    <>
      <HeroSection variant="page" content={data.hero} />
      <ContactChannelsSection content={data.channels} />
      <ContactMessageSection content={data.message} />
      <ContactOfficesSection content={data.offices} />
      <ScrollEnhancements />
    </>
  );
}
