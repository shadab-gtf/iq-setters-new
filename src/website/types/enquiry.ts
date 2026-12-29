import type { SiteLink } from "@/website/types/navigation";

/** The "Schedule a demo" enquiry dialog: a short pitch on the left, the form on the right, then a thank-you. */
export interface EnquiryContent {
  close: string;
  intro: {
    title: string;
    description: string;
    points: readonly string[];
    callLabel: string;
    phone: SiteLink;
  };
  form: {
    title: string;
    interestLabel: string;
    interests: readonly string[];
    submit: string;
    sending: string;
    consent: { before: string; link: SiteLink };
  };
  success: {
    title: string;
    description: string;
    phone: SiteLink;
    back: string;
  };
}
