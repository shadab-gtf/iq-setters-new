import ClientsSection from "@/website/components/about/ClientsSection";
import MissionSection from "@/website/components/about/MissionSection";
import TeamSection from "@/website/components/about/TeamSection";
import ValuesSection from "@/website/components/about/ValuesSection";
import FaqSection from "@/website/components/faq/FaqSection";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import TrustedTechnologySection from "@/website/components/trusted-technology/TrustedTechnologySection";
import type { AboutPageData } from "@/website/types/about";

export default function AboutPageContent({ data }: { data: AboutPageData }) {
  const { hero, technology, clients, values, mission, team, faq } = data;

  return (
    <>
      <HeroSection variant="page" content={hero} />
      <TrustedTechnologySection id="stats" content={technology} className="bg-page [--stat-fade:var(--figma-page)] [--stat-label:var(--figma-red-text)]" />
      <ClientsSection content={clients} />
      <ValuesSection content={values} />
      <MissionSection content={mission} />
      <TeamSection content={team} />
      <FaqSection content={faq} />
      {/* Text reveals, emblem video and smooth scrolling, same as the homepage. */}
      <ScrollEnhancements />
    </>
  );
}
