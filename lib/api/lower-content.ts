import { demoHref, pricingHref } from "@/lib/api/site-links";

export interface TechnologyStat {
  value: string;
  label: string;
  description?: string;
  artwork?: { src: string; width: number; height: number };
}

export interface FooterEntry {
  label: string;
  href?: string;
}

const productUrl = "https://iqsetters.com/lms-landing-page";
const termsUrl = "https://www.iqsetters.com/terms-of-use.html";

export const technologyContent = {
  accent: "Trusted Technology",
  title: "for Real Estate Operations.",
  description:
    "Since 2019, IQSetters has helped builders, developers and real estate sales organizations standardize lead management and post-sales execution.",
  stats: [
    {
      value: "2019",
      label: "Foundation Year",
      artwork: { src: "/design/99c4bbb30910979e.png", width: 720, height: 1280 },
    },
    {
      value: "1M+",
      label: "Leads Managed",
      description: "Property inquiries captured, routed and tracked in real time",
    },
    {
      value: "500+",
      label: "Trusted Clients",
      artwork: { src: "/design/5214bd3a8c1f1c0c.png", width: 552, height: 1104 },
    },
    {
      value: "98%",
      label: "Uptime",
      description: "Reliable cloud infrastructure for daily sales and field operations",
    },
  ] satisfies TechnologyStat[],
  action: { label: "Know More", href: productUrl },
};

export const supportContent = {
  eyebrow: "Support",
  accent: "24/7",
  title: "Real-time Support",
  description: [
    "IQSetters has the highest rated client support in software.",
    "We’re here 24 hours a day, every day of the week, including holidays.",
  ],
  email: { label: "Email Support", href: "mailto:support@iqsetters.com" },
  phone: { label: "Phone Support", href: "tel:+918929406040" },
};

export const faqContent = {
  title: "Frequently Ask",
  accent: "Questions",
  description:
    "Find answers to your most common questions about iQLMS, its features, integrations, and how it simplifies your real estate lead management.",
  items: [
    {
      question: "What is a Real Estate CRM Software?",
      answer:
        "A real estate CRM is software for managing property enquiries and customer relationships. It brings prospect details, conversations, reminders, and site visits together so your sales team can track each enquiry through to booking.",
    },
    {
      question: "Why Choose IQSetters CRM ?",
      answer:
        "IQSetters CRM is built for real estate sales. It can capture enquiries from advertising and property portals, assign them to your team using your routing rules, and show real-time reports by project, user, and lead source.",
    },
    {
      question: "Why Use a real-estate CRM for your business ?",
      answer:
        "A shared pipeline helps your team see who owns each enquiry, when to follow up, and which leads are ready for a visit. It also gives managers a clear view of results across projects and lead sources.",
    },
    {
      question: "Is your data Safe with IQSetters CRM?",
      answer:
        "IQSetters offers data-security features for its lead management platform. Contact the support team for information about how your data is handled and which controls are available for your deployment.",
    },
    {
      question: "Who is suitable to use IQSetters CRM?",
      answer:
        "IQSetters CRM serves builders, developers, agencies, and real estate sales teams that manage property enquiries, assign leads, and coordinate follow-ups and site visits.",
    },
  ],
};

export const footerContent = {
  offices: [
    {
      name: "Noida HQ",
      address: "Plot No. D-84, First Floor, Sector 2, Noida 201301, Uttar Pradesh",
    },
    {
      name: "Gurgaon Office",
      address: "Plot No. 806, Sector-21, Gurgaon 122001, Haryana",
    },
    {
      name: "Edinburgh Office",
      address: "EH11 2YL Edinburgh, Scotland, United Kingdom",
    },
  ],
  groups: [
    {
      name: "Products",
      entries: [
        { label: "IQLMS Platform", href: productUrl },
        { label: "IQLMS Pre-Sales", href: productUrl },
        { label: "Post-Sales LMS", href: "https://www.iqsetters.com/post-sales-crm-real-estate" },
        { label: "IQLMS & IQLMS Lite Apps", href: "https://play.google.com/store/apps/details?id=com.iqlms" },
        { label: "HRMS", href: "https://www.iqsetters.com/hrm" },
        { label: "WhatsApp Business API", href: "https://iqsetters.com/whatsapp-business-api" },
      ],
    },
    {
      name: "Solutions",
      entries: [
        { label: "For Builders", href: "#journey" },
        { label: "For Developers", href: "#journey" },
        { label: "For Agencies", href: "#journey" },
        { label: "Channel Partners" },
        { label: "IT & Tech Services", href: "https://www.iqsetters.com/" },
      ],
    },
    {
      name: "Company",
      entries: [
        { label: "About Us", href: "#technology" },
        { label: "Pricing", href: pricingHref },
        { label: "Case Studies", href: "https://www.iqsetters.com/case-studies" },
        { label: "Resources & Blogs", href: "https://www.iqsetters.com/blog" },
        { label: "Book A Demo", href: demoHref },
        { label: "Contact Us", href: "#contact" },
      ],
    },
  ] satisfies { name: string; entries: FooterEntry[] }[],
  policies: [
    { label: "Privacy Policy", href: "https://www.iqsetters.com/privacy-policy.html" },
    { label: "Disclaimer", href: termsUrl },
    { label: "Terms & Conditions", href: termsUrl },
  ] satisfies FooterEntry[],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/official-iqsetters/" },
    { label: "Instagram" },
    { label: "Facebook" },
  ] satisfies FooterEntry[],
  copyright: "© 2026 IQSetters. Founded 2019. All Rights Reserved.",
};
