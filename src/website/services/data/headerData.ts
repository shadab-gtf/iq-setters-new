import "server-only";

import type { HeaderProps } from "@/website/types/header";
import { aboutHref, blogHref, careersHref, comingSoonHrefs as soon, contactHref, demoHref, faqsHref, postSalesHref, pricingHref, productsHref } from "./siteLinks";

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
            { label: "IQLMS Platform", description: "The complete lead management system", icon: "platform", href: soon.platform },
            { label: "IQLMS Pre-Sales", description: "Capture, assign and follow up every enquiry", icon: "funnel", href: soon.preSales },
            { label: "Post-Sales LMS", description: "Manage bookings and customers after the sale", icon: "key", href: postSalesHref },
            { label: "IQLMS & IQLMS Lite Apps", description: "Your CRM on your phone", icon: "mobile", href: soon.apps },
            { label: "HRMS", description: "Manage your people and HR in one place", icon: "people", href: soon.hrms },
            { label: "WhatsApp Business API", description: "Reach leads and customers on WhatsApp", icon: "message", href: soon.whatsapp },
          ],
        }],
        promo: {
          title: "Every product, one place",
          description: "See what each IQSetters product does and how they work together.",
          action: { label: "Explore Our Products", href: productsHref },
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
              { label: "For Builders", description: "Run every project's leads from one place", icon: "buildings", href: soon.builders },
              { label: "For Developers", description: "Track enquiries from first call to booking", icon: "developer", href: soon.developers },
              { label: "For Agencies", description: "Manage leads for several clients at once", icon: "agency", href: soon.agencies },
              { label: "Channel Partners", description: "Work together with your partner network", icon: "partners", href: soon.channelPartners },
            ],
          },
          {
            label: "IT Services",
            links: [
              { label: "IT & Tech Services", description: "Websites, apps, SEO and analytics", icon: "code", href: soon.itServices },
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
            { label: "Case Studies", description: "How teams use IQSetters", icon: "chart", href: soon.caseStudies },
            { label: "FAQs", description: "Answers to common questions", icon: "question", href: faqsHref },
            { label: "Tax Benefits", description: "What you can claim when you buy software", icon: "receipt", href: soon.taxBenefits },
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
              { label: "About Us", description: "Who we are, since 2019", icon: "info", href: aboutHref },
              { label: "Mission & Values", description: "What drives our work", icon: "target", href: soon.missionValues },
              { label: "Why Choose Us", description: "What makes IQSetters different", icon: "verify", href: soon.whyChooseUs },
              { label: "Our Team", description: "The people behind IQSetters", icon: "team", href: soon.ourTeam },
            ],
          },
          {
            label: "Careers",
            links: [
              { label: "Work Culture", description: "How we work together", icon: "culture", href: "/work-culture" },
              { label: "Work With Us", description: "Open roles and applications", icon: "work", href: careersHref },
              { label: "Life at iQSetters", description: "Moments we've celebrated", icon: "life", href: soon.lifeAtIqsetters },
              { label: "Contact Us", description: "Offices, phones and email", icon: "mail", href: contactHref },
            ],
          },
        ],
      },
    },
  ],
  schedule: { label: "Schedule a Demo", href: demoHref },
};
