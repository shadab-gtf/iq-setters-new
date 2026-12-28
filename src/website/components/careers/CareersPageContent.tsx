import ApplicationSection from "@/website/components/careers/ApplicationSection";
import ExpectSection from "@/website/components/careers/ExpectSection";
import { RoleSelectionProvider } from "@/website/components/careers/RoleSelection";
import RolesSection from "@/website/components/careers/RolesSection";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import type { CareersPageData } from "@/website/types/careers";

export default function CareersPageContent({ data }: { data: CareersPageData }) {
  const { hero, expect, roles, application } = data;

  return (
    <>
      <HeroSection variant="page" content={hero} />
      <ExpectSection content={expect} />
      {/* A role picked in the list fills in the form below it. */}
      <RoleSelectionProvider>
        <RolesSection content={roles} />
        <ApplicationSection content={application} roles={roles.roles} />
      </RoleSelectionProvider>
      <ScrollEnhancements />
    </>
  );
}
