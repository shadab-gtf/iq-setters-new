export const pricingHref = "/pricing";
export const careersHref = "/work-with-us";
export const faqsHref = "/faqs";
export const contactHref = "/contact";
export const blogHref = "/blogs";
export const blogPostHref = (slug: string) => `${blogHref}/${slug}`;
export const demoHref = "mailto:sales@iqsetters.com?subject=IQSetters%20Demo";
export const productUrl = "https://iqsetters.com/lms-landing-page";

/** A sales email with the subject filled in, e.g. for a plan or a quote. */
export const enquiryHref = (subject: string) => `mailto:sales@iqsetters.com?subject=${encodeURIComponent(subject)}`;
