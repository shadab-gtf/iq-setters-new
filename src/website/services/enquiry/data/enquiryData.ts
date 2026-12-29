import type { EnquiryContent } from "@/website/types/enquiry";
import { privacyPolicyHref } from "../../data/siteLinks";

const phone = { label: "+91 89294 06040", href: "tel:+918929406040" };

export const enquiryContent: EnquiryContent = {
  close: "Close",
  intro: {
    title: "See how it fits your team",
    description: "Leave your details and we'll call you back.",
    points: ["A walkthrough of the CRM", "A price for your team size", "Help moving your leads"],
    callLabel: "Rather talk now?",
    phone,
  },
  form: {
    title: "Send an Enquiry",
    interestLabel: "I'm interested in",
    interests: ["CRM", "Website", "Mobile App", "SEO", "Something else"],
    submit: "Send enquiry",
    sending: "Sending…",
    consent: { before: "By sending this, you agree to our", link: { label: "Privacy Policy", href: privacyPolicyHref } },
  },
  success: {
    title: "Enquiry sent",
    description: "Thanks. Our team will call you on the number you gave. If it's urgent, call",
    phone,
    back: "Back to the site",
  },
};
