import "server-only";

import type { FooterData } from "@/website/types/footer";
import {
  aboutHref,
  blogHref,
  comingSoonHrefs as soon,
  contactHref,
  demoHref,
  postSalesHref,
  pricingHref,
  privacyPolicyHref,
  refundPolicyHref,
  termsHref,
} from "./siteLinks";

export { headerContent } from "./headerData";

const homeHref = "/#top";

export const footerContent: FooterData = {
  homeHref,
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
        { label: "IQLMS Platform", href: soon.platform },
        { label: "IQLMS Pre-Sales", href: soon.preSales },
        { label: "Post-Sales LMS", href: postSalesHref },
        { label: "IQLMS & IQLMS Lite Apps", href: soon.apps },
        { label: "HRMS", href: soon.hrms },
        { label: "WhatsApp Business API", href: soon.whatsapp },
      ],
    },
    {
      name: "Solutions",
      entries: [
        { label: "For Builders", href: soon.builders },
        { label: "For Developers", href: soon.developers },
        { label: "For Agencies", href: soon.agencies },
        { label: "Channel Partners", href: soon.channelPartners },
        { label: "IT & Tech Services", href: soon.itServices },
      ],
    },
    {
      name: "Company",
      entries: [
        { label: "About Us", href: aboutHref },
        { label: "Pricing", href: pricingHref },
        { label: "Case Studies", href: soon.caseStudies },
        { label: "Resources & Blogs", href: blogHref },
        { label: "Book A Demo", href: demoHref },
        { label: "Contact Us", href: contactHref },
      ],
    },
  ],
  policies: [
    { label: "Privacy Policy", href: privacyPolicyHref },
    { label: "Disclaimer", href: `${termsHref}#disclaimer-of-guarantees` },
    { label: "Terms & Conditions", href: termsHref },
    { label: "Refund Policy", href: refundPolicyHref },
  ],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/official-iqsetters/" },
    { label: "Instagram" },
    { label: "Facebook" },
  ],
  copyright: "© 2026 IQSetters. Founded 2019. All Rights Reserved.",
};
