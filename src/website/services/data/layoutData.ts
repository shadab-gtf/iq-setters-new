import "server-only";

import type { FooterData } from "@/website/types/footer";
import { demoHref, pricingHref, productUrl } from "./siteLinks";

export { headerContent } from "./headerData";

const termsUrl = "https://www.iqsetters.com/terms-of-use.html";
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
        { label: "For Builders", href: "/#journey" },
        { label: "For Developers", href: "/#journey" },
        { label: "For Agencies", href: "/#journey" },
        { label: "Channel Partners" },
        { label: "IT & Tech Services", href: "https://www.iqsetters.com/" },
      ],
    },
    {
      name: "Company",
      entries: [
        { label: "About Us", href: "/#technology" },
        { label: "Pricing", href: pricingHref },
        { label: "Case Studies", href: "https://www.iqsetters.com/case-studies" },
        { label: "Resources & Blogs", href: "https://www.iqsetters.com/blog" },
        { label: "Book A Demo", href: demoHref },
        { label: "Contact Us", href: "/#contact" },
      ],
    },
  ],
  policies: [
    { label: "Privacy Policy", href: "https://www.iqsetters.com/privacy-policy.html" },
    { label: "Disclaimer", href: termsUrl },
    { label: "Terms & Conditions", href: termsUrl },
  ],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/official-iqsetters/" },
    { label: "Instagram" },
    { label: "Facebook" },
  ],
  copyright: "© 2026 IQSetters. Founded 2019. All Rights Reserved.",
};
