import { contactHref } from "@/website/services/data/siteLinks";
import type { IntegrationsContent } from "@/website/types/integrations";
import type { JourneyContent } from "@/website/types/journey";

export const journeyContent = {
  accent: "Complete Lead Journey",
  title: "from Enquiry to Conversion",
  description:
    "Track and manage every stage of your lead journey with iQLMS, from initial enquiry and follow-ups to site visits and final bookings, all within one connected platform.",
  stages: [
    {
      title: "Lead Capturing",
      description: "Magicbricks, 99acres, Google Ads, Meta & website APIs",
    },
    {
      title: "Lead Distribution",
      description: "Round-robin and rule-based project routing",
    },
    {
      title: "Follow-Up Automation",
      description: "Tasks, call logs, WhatsApp & SLA reminders",
    },
    {
      title: "Sales Pipeline",
      description: "Site visits, qualification & unit inventory matching",
    },
    {
      title: "Reporting & Analytics",
      description: "Source attribution, advisor scorecards & forecasts",
    },
  ],
  closingEyebrow: "The Connected Lead Journey",
  closingTitle: ["Every Lead.", "One Connected Journey."],
} satisfies JourneyContent;

export const integrationsContent = {
  accent: "All Your Platforms.",
  title: "One Intelligent System.",
  description:
    "Seamlessly connect your lead sources, marketing channels, and business tools in one unified platform for effortless lead management and smarter real estate sales.",
  platforms: ["Google Ads", "Google", "Facebook", "Instagram", "WhatsApp"],
  closingDescription:
    "Bring every lead source together, simplify your workflows, and turn connected data into better sales opportunities",
  action: { label: "Get Started today", href: contactHref },
} satisfies IntegrationsContent;
