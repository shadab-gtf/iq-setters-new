import type { NotFoundContent } from "@/website/types/notFound";
import { blogHref, contactHref, faqsHref, postSalesHref } from "./siteLinks";

export const notFoundContent: NotFoundContent = {
  codeLabel: "Error 404",
  title: "There\u2019s no page at this address.",
  addressLead: "We looked for",
  description: "The link may be old or mistyped. Check the address, or carry on from one of the pages below.",
  primary: { label: "Back to home", href: "/" },
  secondary: { label: "Contact us", href: contactHref },
  suggestionsTitle: "Popular pages",
  suggestions: [
    { label: "Post-Sales LMS", href: postSalesHref, description: "Bookings, payments and handover" },
    { label: "Blog", href: blogHref, description: "Ideas on websites, SEO, apps and growth" },
    { label: "FAQs", href: faqsHref, description: "Answers about the CRM and our services" },
    { label: "Contact", href: contactHref, description: "Sales, support and our offices" },
  ],
};
