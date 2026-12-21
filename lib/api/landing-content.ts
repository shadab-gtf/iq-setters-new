import "server-only";

import type { AutomationContent, HeroContent } from "@/types/landing";
import automationPhone from "@/public/design/383f146ec7a41b02.png";
import { demoHref, pricingHref } from "@/lib/api/site-links";

export const heroContent: HeroContent = {
  eyebrow: "Built for Real Estate Professionals",
  title: {
    start: "A Smarter",
    accent: "Real Estate LMS",
    end: "to Track, Nurture, and Convert Leads.",
  },
  description:
    "Streamline your sales process, automate follow-ups, and manage every lead from a single platform. Empower your team to close more deals with ease.",
  metrics: [
    { value: "1M+", label: "Leads Managed" },
    { value: "500+", label: "Trusted Clients" },
    { value: "98%", label: "System Uptime" },
  ],
  navigation: [
    { label: "IQLMS", href: "#iqlms" },
    { label: "Products", href: "#integrations" },
    { label: "Solutions", href: "#journey" },
    { label: "Pricing", href: pricingHref },
    { label: "Resources", href: "#faq" },
    { label: "About", href: "#technology" },
  ],
  actions: {
    schedule: { label: "Schedule a Demo", href: demoHref },
    demo: { label: "Book a Personalized Demo", href: demoHref },
    explore: { label: "Explore IQLMS", href: "#iqlms" },
  },
};

export const automationContent: AutomationContent = {
  accent: "Intelligent Automation",
  title: "for Smarter Real Estate Sales",
  description:
    "Automate lead assignments, track team performance, and stay on top of every follow-up with intelligent notifications and customisable workflows. Keep your sales operations efficient, connected, and in control.",
  phone: automationPhone,
  features: [
    {
      label: "Automation Feature",
      title: ["No Activity Timer", "& Auto Reassignment"],
      icon: "automation",
      surface: "warm",
    },
    {
      label: "Stay on Track",
      title: ["Task & Follow-Up", "Notifications"],
      icon: "calendar",
      surface: "blush",
    },
    {
      label: "Communication Hub",
      title: ["Call Summary &", "Performance Tracking"],
      icon: "call",
      surface: "warm",
    },
    {
      label: "Administration",
      title: ["Admin Control &", "Customization"],
      icon: "admin",
      surface: "blush",
    },
  ],
};
