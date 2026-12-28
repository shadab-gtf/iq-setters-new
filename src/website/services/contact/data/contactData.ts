import type { ContactChannelsContent, ContactMessageContent, ContactOfficesContent } from "@/website/types/contact";
import type { HeroSectionData } from "@/website/types/hero";

const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const contactHeroContent: HeroSectionData = {
  eyebrow: "Contact us",
  title: {
    start: "Let's Talk About",
    accent: "Your Business",
    end: "We're Here to Help.",
  },
  description: "Questions about our products, a project or support? Pick the way that suits you and we'll get back to you as soon as we can.",
};

export const contactChannelsContent: ContactChannelsContent = {
  accent: "How can",
  title: "we help?",
  description: "Pick the team you need. Each one reaches the right people directly, so you don't wait to be passed along.",
  items: [
    {
      icon: "mail",
      title: "Talk to sales",
      description: "New projects, demos and pricing.",
      lines: [{ links: [{ label: "sales@iqsetters.com", href: "mailto:sales@iqsetters.com" }] }],
      action: { label: "Email sales", href: "mailto:sales@iqsetters.com?subject=Sales%20enquiry" },
    },
    {
      icon: "headset",
      title: "Get support",
      description: "Help with a product you already use.",
      lines: [{ links: [{ label: "support@iqsetters.com", href: "mailto:support@iqsetters.com" }] }],
      action: { label: "Email support", href: "mailto:support@iqsetters.com?subject=Support%20request" },
    },
    {
      icon: "phone",
      title: "Call us",
      lines: [
        { label: "India", links: [{ label: "+91 89294 06040", href: tel("+91 89294 06040") }] },
        {
          label: "UK",
          links: [
            { label: "+44 7584 602436", href: tel("+44 7584 602436") },
            { label: "+44 7990 271147", href: tel("+44 7990 271147") },
          ],
        },
      ],
      action: { label: "Call India", href: tel("+91 89294 06040") },
    },
  ],
};

export const contactMessageContent: ContactMessageContent = {
  accent: "Send us",
  title: "a message",
  description: "Tell us what you need and pick the closest topic. We'll reply by email or phone.",
  points: ["Lead management and CRM", "Websites, apps and SEO", "Billing, support and feedback"],
  topics: ["Lead management and CRM", "Website or web app", "Mobile app", "SEO and digital marketing", "Billing and payments", "Product support", "Partnerships", "Something else"],
  submit: "Send message",
  success: {
    title: "Message sent",
    description: "Thanks for getting in touch. The right team will reply within one working day.",
    again: "Send another message",
  },
};

export const contactOfficesContent: ContactOfficesContent = {
  accent: "Visit",
  title: "our offices",
  description: "Two offices in India and one in the United Kingdom.",
  directionsLabel: "Get directions",
  items: [
    { icon: "building", city: "Noida", badge: "Head office", address: "Plot No. D-84, First Floor, Sector 2, Noida 201301, Uttar Pradesh", primary: true },
    { icon: "pin", city: "Gurgaon", badge: "India", address: "Plot No. 906, Sector 31, Gurgaon 122001, Haryana" },
    { icon: "pin", city: "Edinburgh", badge: "United Kingdom", address: "EH11 3TL, Edinburgh, Scotland, United Kingdom" },
  ],
};
