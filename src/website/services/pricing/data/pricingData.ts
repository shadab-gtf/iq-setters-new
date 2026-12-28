import type { FaqContent } from "@/website/types/faq";
import type { HeroSectionData } from "@/website/types/hero";
import type { GstContent, ItServicesContent, PlansContent, PricingFee } from "@/website/types/pricing";
import { enquiryHref } from "../../data/siteLinks";

export const pricingHeroContent: HeroSectionData = {
  eyebrow: "Pricing",
  title: {
    start: "Simple Plans for",
    accent: "Every Team Size",
    end: "with No Hidden Costs",
  },
  description:
    "Pick a plan by how many people use IQSetters. Every plan includes setup, training and a dedicated account manager, and the price per user drops as your team grows.",
};

/** Every plan comes with the same features and one-time costs; only seats and price change. */
const planFeatures = [
  "Desktop and mobile access",
  "Setup and onboarding",
  "Online admin and user training",
  "A dedicated account manager",
  "API support for website and landing pages",
  "Workflow building, consulting and training",
] as const;

const oneTimeFees: readonly PricingFee[] = [
  { label: "Setup and training, once", amount: "₹10,000" },
  { label: "Database migration, optional", amount: "₹15,000" },
];

const interested = (plan: string) => ({ label: "I'm interested", href: enquiryHref(`IQSetters ${plan} plan`) });

export const plansContent: PlansContent = {
  title: "Plans and prices",
  plans: [
    {
      name: "Beginner",
      tier: "standard",
      seats: "Up to 5 users",
      price: "₹10,000",
      period: "month",
      note: "₹2,000 per user",
      features: planFeatures,
      fees: oneTimeFees,
      action: interested("Beginner"),
    },
    {
      name: "Beginner Plus",
      tier: "standard",
      seats: "Up to 10 users",
      price: "₹15,000",
      period: "month",
      note: "₹1,500 per user",
      features: planFeatures,
      fees: oneTimeFees,
      action: interested("Beginner Plus"),
    },
    {
      name: "Beginner Advanced",
      tier: "standard",
      seats: "Up to 15 users",
      price: "₹18,750",
      period: "month",
      note: "₹1,250 per user",
      features: planFeatures,
      fees: oneTimeFees,
      action: interested("Beginner Advanced"),
    },
    {
      name: "Small Enterprise",
      tier: "featured",
      badge: "Best value",
      seats: "Up to 20 users",
      price: "₹20,000",
      period: "month",
      note: "₹1,000 per user, the lowest",
      features: planFeatures,
      fees: oneTimeFees,
      action: interested("Small Enterprise"),
    },
    {
      name: "Big Enterprise",
      tier: "custom",
      seats: "20+ users",
      price: "On request",
      note: "A quote for your team size",
      features: planFeatures,
      fees: oneTimeFees,
      action: { label: "Request pricing", href: enquiryHref("IQSetters Big Enterprise pricing") },
    },
  ],
  footnote: "Prices exclude GST. One-time costs are paid once, when you start.",
};

const quote = (service: string) => ({ label: "Get a quote", href: enquiryHref(`Quote: ${service}`) });

export const itServicesContent: ItServicesContent = {
  accent: "IT services",
  title: "quoted per project",
  description:
    "Websites, apps and marketing work are priced to the job. Tell us what you need and we will send a quote.",
  items: [
    {
      title: "Website development",
      icon: "globe",
      points: ["Designed around your brand", "Responsive on every device", "Easy updates through a CMS"],
      action: quote("Website development"),
    },
    {
      title: "Mobile app development",
      icon: "phone",
      points: ["Built to your requirements", "Tested and published to the stores", "Support and maintenance"],
      action: quote("Mobile app development"),
    },
    {
      title: "E-commerce and CMS",
      icon: "cart",
      points: ["Shop features built in", "Easy content updates", "Security for customer data"],
      action: quote("E-commerce and CMS"),
    },
    {
      title: "Web analytics",
      icon: "chart",
      points: ["Set up around your goals", "A full analytics suite", "Ongoing support"],
      action: quote("Web analytics"),
    },
    {
      title: "Search engine optimization",
      icon: "search",
      points: ["Keyword research", "On-page and off-page work", "Regular reporting"],
      action: quote("Search engine optimization"),
    },
    {
      title: "Astrology platform",
      icon: "moon",
      points: ["Horoscopes and birth charts", "Vedic tools, tarot and kundli", "SEO for astrology searches"],
      action: quote("Astrology platform"),
    },
  ],
};

export const gstContent: GstContent = {
  title: "You may be able to claim back the GST",
  description:
    "GST-registered businesses can often claim credit for the 18% on their invoice. Residential projects on the 1% or 5% scheme usually can't, so check with your accountant.",
  comparison: [
    { label: "Small Enterprise with GST", amount: "₹23,600" },
    { label: "After GST credit", amount: "₹20,000", highlight: true },
  ],
};

export const pricingFaqContent: FaqContent = {
  title: "Pricing",
  accent: "Questions",
  description: "What the plans include, what you pay once, and how GST works on your invoice.",
  items: [
    {
      question: "Do the prices include GST?",
      answer:
        "No. All prices exclude GST, which is added at 18% on your invoice. GST-registered businesses can usually claim it back as input credit.",
    },
    {
      question: "What do the one-time costs cover?",
      answer:
        "Setup and training (₹10,000) covers configuring your account and training your admins and users online. Database migration (₹15,000) is optional and moves your existing leads into IQSetters.",
    },
    {
      question: "Can I move to a bigger plan as my team grows?",
      answer:
        "Yes. Talk to your account manager and we will move your account to the plan that fits your team size.",
    },
    {
      question: "We have more than 20 users. What does it cost?",
      answer:
        "Big Enterprise is priced to your team. Request pricing and we will send a quote for the number of users you need.",
    },
    {
      question: "Are IT services part of the CRM plans?",
      answer:
        "No. Websites, apps, SEO and analytics are quoted per project, separately from the CRM plans.",
    },
  ],
};
