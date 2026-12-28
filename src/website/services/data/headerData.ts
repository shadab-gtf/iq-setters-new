import "server-only";

import type { HeaderProps } from "@/website/types/header";
import { blogHref, careersHref, contactHref, demoHref, faqsHref, pricingHref, productUrl } from "./siteLinks";

const website = "https://www.iqsetters.com";

export const headerContent: HeaderProps = {
  homeHref: "/#top",
  navigation: [
    { label: "IQLMS", href: "/#iqlms" },
    {
      label: "Products",
      menu: {
        id: "products",
        groups: [{
          label: "Products",
          links: [
            { label: "IQLMS Platform", description: "The complete lead management system", icon: "platform", href: productUrl },
            { label: "IQLMS Pre-Sales", description: "Capture, assign and follow up every enquiry", icon: "funnel", href: website + "/pre-sales-crm-real-estate" },
            { label: "Post-Sales LMS", description: "Manage bookings and customers after the sale", icon: "key", href: website + "/post-sales-crm-real-estate" },
            { label: "IQLMS & IQLMS Lite Apps", description: "Your CRM on your phone", icon: "mobile", href: "https://play.google.com/store/apps/details?id=com.iqlms" },
            { label: "HRMS", description: "Manage your people and HR in one place", icon: "people", href: website + "/hrm" },
            { label: "WhatsApp Business API", description: "Reach leads and customers on WhatsApp", icon: "message", href: website + "/whatsapp-business-api" },
          ],
        }],
        promo: {
          title: "See IQLMS in action",
          description: "Get a closer look at how IQLMS fits into your sales workflow.",
          action: { label: "View Product Walkthrough", href: productUrl },
          tone: "crimson",
        },
      },
    },
    {
      label: "Solutions",
      menu: {
        id: "solutions",
        groups: [
          {
            label: "Built for",
            links: [
              { label: "For Builders", description: "Run every project's leads from one place", icon: "buildings", href: "/#journey" },
              { label: "For Developers", description: "Track enquiries from first call to booking", icon: "developer", href: "/#journey" },
              { label: "For Agencies", description: "Manage leads for several clients at once", icon: "agency", href: "/#journey" },
              { label: "Channel Partners", description: "Work together with your partner network", icon: "partners", href: contactHref, ownsPage: false },
            ],
          },
          {
            label: "IT Services",
            links: [
              { label: "IT & Tech Services", description: "Websites, apps, SEO and analytics", icon: "code", href: website + "/solutions" },
            ],
          },
        ],
      },
    },
    { label: "Pricing", href: pricingHref },
    {
      label: "Resources",
      menu: {
        id: "resources",
        groups: [{
          label: "Learn",
          links: [
            { label: "Blog", description: "Ideas on websites, SEO, apps and growth", icon: "blog", href: blogHref },
            { label: "Case Studies", description: "How teams use IQSetters", icon: "chart", href: website + "/case-studies" },
            { label: "FAQs", description: "Answers to common questions", icon: "question", href: faqsHref },
            { label: "Tax Benefits", description: "What you can claim when you buy software", icon: "receipt", href: contactHref, ownsPage: false },
          ],
        }],
        promo: {
          title: "Not sure where to start?",
          description: "Talk to our team and get answers about your setup.",
          action: { label: "Contact Us", href: contactHref },
        },
      },
    },
    {
      label: "About",
      menu: {
        id: "about",
        groups: [
          {
            label: "Company",
            links: [
              { label: "About Us", description: "Who we are, since 2019", icon: "info", href: "/about" },
              { label: "Mission & Values", description: "What drives our work", icon: "target", href: website + "/mission-values" },
              { label: "Why Choose Us", description: "What makes IQSetters different", icon: "verify", href: website + "/why-choose-us" },
              { label: "Our Team", description: "The people behind IQSetters", icon: "team", href: website + "/our-team" },
            ],
          },
          {
            label: "Careers",
            links: [
              { label: "Work Culture", description: "How we work together", icon: "culture", href: "/work-culture" },
              { label: "Work With Us", description: "Open roles and applications", icon: "work", href: careersHref },
              { label: "Life at iQSetters", description: "Moments we've celebrated", icon: "life", href: website + "/life-at-iqsetters" },
              { label: "Contact Us", description: "Offices, phones and email", icon: "mail", href: contactHref },
            ],
          },
        ],
      },
    },
  ],
  schedule: { label: "Schedule a Demo", href: demoHref },
};
