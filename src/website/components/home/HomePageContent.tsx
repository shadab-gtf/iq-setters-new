import BelowFoldSections from "@/website/components/home/BelowFoldSections";
import HeroSection from "@/website/components/hero/HeroSection";
import type { HomePageData } from "@/website/types/home";

export default function HomePageContent({ data }: { data: HomePageData }) {
  const { hero, sections } = data;

  return (
    <>
      <HeroSection content={hero} />
      <BelowFoldSections {...sections} />
    </>
  );
}
