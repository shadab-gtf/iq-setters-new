export const pricingHref = "/pricing";
export const careersHref = "/work-with-us";
export const faqsHref = "/faqs";
export const contactHref = "/contact";
export const aboutHref = "/about";
export const blogHref = "/blogs";
export const blogPostHref = (slug: string) => `${blogHref}/${slug}`;
export const termsHref = "/terms-of-use";
export const privacyPolicyHref = "/privacy-policy";
export const refundPolicyHref = "/refund-policy";
export const supportEmail = "support@iqsetters.com";
/** Opens the enquiry dialog; without JavaScript it lands on the contact form. */
export const demoHref = "/contact#message";

/** Live product pages. */
export const productsHref = "/products";
export const postSalesHref = "/products/post-sales-lms";

/**
 * Pages that are planned but not built yet. Each already has its final address and shows a "coming soon"
 * page there (see comingSoonData.ts), so links don't change when the real page ships: add a route folder
 * at the same path and remove the entry from comingSoonData.
 */
export const comingSoonHrefs = {
  platform: "/products/iqlms-platform",
  preSales: "/products/pre-sales-crm",
  apps: "/products/mobile-apps",
  hrms: "/products/hrms",
  whatsapp: "/products/whatsapp-business-api",
  builders: "/solutions/builders",
  developers: "/solutions/developers",
  agencies: "/solutions/agencies",
  channelPartners: "/solutions/channel-partners",
  itServices: "/solutions/it-services",
  caseStudies: "/case-studies",
  taxBenefits: "/tax-benefits",
  missionValues: "/about/mission-values",
  whyChooseUs: "/about/why-choose-us",
  ourTeam: "/about/our-team",
  lifeAtIqsetters: "/about/life-at-iqsetters",
} as const;

/** A sales email with the subject filled in, e.g. for a plan or a quote. */
export const enquiryHref = (subject: string) => `mailto:sales@iqsetters.com?subject=${encodeURIComponent(subject)}`;
