import CareersSection from "@/website/components/culture/CareersSection";
import CultureIntroSection from "@/website/components/culture/CultureIntroSection";
import CultureValuesSection from "@/website/components/culture/CultureValuesSection";
import MomentsSection from "@/website/components/culture/MomentsSection";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import type { CulturePageData } from "@/website/types/culture";

export default function CulturePageContent({ data }: { data: CulturePageData }) {
  const { hero, intro, values, moments, careers } = data;

  return (
    <>
      <HeroSection variant="page" content={hero} />
      <CultureIntroSection content={intro} />
      <CultureValuesSection content={values} />
      <MomentsSection content={moments} />
      <CareersSection content={careers} />
      {/* Text, photo and rule reveals on scroll, and smooth scrolling, same as the other pages. */}
      <ScrollEnhancements />
    </>
  );
}
