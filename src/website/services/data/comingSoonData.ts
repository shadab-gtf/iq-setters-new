import type { ComingSoonContent } from "@/website/types/comingSoon";
import { aboutHref, blogHref, comingSoonHrefs as soon, contactHref, postSalesHref, pricingHref, productsHref } from "./siteLinks";

export const comingSoonContent: ComingSoonContent = {
  eyebrow: "Coming soon",
  title: "{name} is coming soon",
  note: "Until then, our team can walk you through it on a call.",
  primary: { label: "Talk to our team", href: contactHref },
  secondary: { label: "Back to home", href: "/" },
  suggestionsTitle: "Available now",
  suggestions: [
    { label: "Post-Sales LMS", href: postSalesHref, description: "Bookings, payments and handover" },
    { label: "Our Products", href: productsHref, description: "Everything IQSetters builds" },
    { label: "About Us", href: aboutHref, description: "Who we are, since 2019" },
    { label: "Blog", href: blogHref, description: "Guides on CRM, SEO and growth" },
  ],
  pages: [
    { href: soon.platform, name: "IQLMS Platform", summary: "A full tour of the IQLMS lead management system, from first enquiry to final booking." },
    { href: soon.preSales, name: "IQLMS Pre-Sales", summary: "Capture enquiries from every portal and ad, assign them by your rules and follow up on time." },
    { href: soon.apps, name: "IQLMS & IQLMS Lite Apps", summary: "Your leads, tasks and calls on your phone, for sales teams in the office and on site." },
    { href: soon.hrms, name: "HRMS", summary: "Hiring, attendance and leave management for your HR department, in one place." },
    { href: soon.whatsapp, name: "WhatsApp Business API", summary: "Message leads and customers on WhatsApp, with updates sent automatically from your CRM." },
    { href: soon.builders, name: "IQSetters for Builders", summary: "How builders run the leads, bookings and handovers of every project from one place." },
    { href: soon.developers, name: "IQSetters for Developers", summary: "How developers track each enquiry from the first call to a confirmed booking." },
    { href: soon.agencies, name: "IQSetters for Agencies", summary: "How agencies manage leads for several clients and projects at the same time." },
    { href: soon.channelPartners, name: "Channel Partners", summary: "How to work with IQSetters as a partner, and how partner leads are shared and tracked." },
    { href: soon.itServices, name: "IT & Tech Services", summary: "Websites, apps, SEO and analytics, built and run by the IQSetters team." },
    { href: soon.caseStudies, name: "Case Studies", summary: "How real estate teams use IQSetters, with the results they measured." },
    { href: soon.taxBenefits, name: "Tax Benefits", summary: "What your business can claim when it buys software, explained in plain terms." },
    { href: soon.missionValues, name: "Mission & Values", summary: "What drives our work and how we make decisions with our clients." },
    { href: soon.whyChooseUs, name: "Why Choose Us", summary: "What makes IQSetters different, from setup and training to support after launch." },
    { href: soon.ourTeam, name: "Our Team", summary: "The people who build, support and sell IQSetters." },
    { href: soon.lifeAtIqsetters, name: "Life at iQSetters", summary: "The moments, events and celebrations of our team." },
  ],
  pricing: {
    href: pricingHref,
    name: "Pricing",
    summary: "We're updating our plans. Contact sales for a quote that fits your team size today.",
  },
};
