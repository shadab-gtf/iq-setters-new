import type { HeroSectionData } from "@/website/types/hero";
import type { FaqBrowserContent } from "@/website/types/faqPage";
import type { CtaBannerContent } from "@/website/components/common/CtaBanner";
import { contactHref } from "../../data/siteLinks";

export const faqHeroContent: HeroSectionData = {
  eyebrow: "FAQs",
  title: {
    start: "Answers to Your",
    accent: "Questions",
    end: "About IQSetters CRM.",
  },
  description: "What the CRM does, what it costs, how to get started, and who to call when you need help.",
};

export const faqBrowserContent: FaqBrowserContent = {
  searchLabel: "Search the questions",
  searchPlaceholder: 'Search a question, for example "GST" or "migration"',
  searchAction: "Search",
  navLabel: "FAQ topics",
  noResults: {
    title: "No questions match your search",
    description: "Try another word, such as \u201cpricing\u201d or \u201ctraining\u201d, or ask us directly.",
  },
  categories: [
    {
      id: "about-the-crm",
      title: "About the CRM",
      items: [
        {
          question: "What is real estate CRM software?",
          answer:
            "Software that keeps every property enquiry in one place, gives it an owner and tracks the follow-ups, site visits and bookings that follow.",
        },
        {
          question: "Why choose IQSetters CRM?",
          answer:
            "It is built for real estate sales. Enquiries from your ads, website and property portals arrive on their own, go to the right person by your routing rules, and every project, user and lead source is reported in real time.",
        },
        {
          question: "Who is IQSetters CRM for?",
          answer:
            "Builders, developers, channel partners, agencies and real estate sales teams of any size that manage property enquiries, follow-ups and site visits.",
        },
        {
          question: "Is your data safe with IQSetters CRM?",
          answer:
            "Your data stays in your account on secure cloud infrastructure, and each user sees only what their role allows. Talk to our support team for details about the controls available for your setup.",
        },
      ],
    },
    {
      id: "plans-and-pricing",
      title: "Plans and pricing",
      items: [
        {
          question: "What does every plan include?",
          answer:
            "Every plan has the same features: desktop and mobile access, setup and onboarding, online admin and user training, a dedicated account manager, API support for your website and landing pages, and help building your workflows. Only the number of users and the price change.",
        },
        {
          question: "Is GST included in the prices?",
          answer:
            "No. All prices exclude GST, which is added at 18% on your invoice. GST-registered businesses can usually claim it back as input credit.",
        },
        {
          question: "What does the one-time setup fee cover?",
          answer:
            "The ₹10,000 setup and training fee covers configuring your account and training your admins and users online. Moving your existing leads in is optional and costs ₹15,000, once.",
        },
        {
          question: "Our team has more than 20 people. What do we pay?",
          answer:
            "Teams of more than 20 users are on Big Enterprise, priced to your team size. Request pricing and we will send a quote for the number of users you need.",
        },
      ],
    },
    {
      id: "getting-started",
      title: "Getting started",
      items: [
        {
          question: "Can you bring over the leads we already have?",
          answer:
            "Yes. Our database migration service moves your existing leads, contacts and history from spreadsheets or another CRM into IQSetters, so your team starts with everything in place.",
        },
        {
          question: "Will our team be trained?",
          answer:
            "Yes. Every plan includes online training for your admins and users, and your account manager stays on hand for questions after you go live.",
        },
        {
          question: "Can the CRM connect to our website?",
          answer:
            "Yes. Every plan includes API support for your website and landing pages, so enquiry forms send leads straight into the CRM.",
        },
        {
          question: "Can my team use it on their phones?",
          answer:
            "Yes. IQSetters works on desktop and mobile, so your team can update leads, log calls and plan site visits from the field.",
        },
      ],
    },
    {
      id: "services-and-support",
      title: "Services and support",
      items: [
        {
          question: "Which IT services do you offer?",
          answer:
            "Besides the CRM, we build websites, mobile apps and e-commerce stores, and offer SEO, web analytics and digital marketing.",
        },
        {
          question: "How are IT services priced?",
          answer: "IT services are quoted per project, separately from the CRM plans. Tell us what you need and we will send a quote.",
        },
        {
          question: "How do I reach support?",
          answer:
            "Our support team is available 24 hours a day, every day, including holidays. Email support@iqsetters.com or call +91 89294 06040.",
        },
      ],
    },
  ],
};

export const faqContactContent: CtaBannerContent = {
  title: "Still have a question?",
  description: "Send us a message or call, and we'll get back to you.",
  action: { label: "Contact us", href: contactHref },
};
