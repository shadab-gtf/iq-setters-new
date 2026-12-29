import "server-only";

import type { FaqContent } from "@/website/types/faq";
import type { HeroSectionData } from "@/website/types/hero";
import type { ProductsPageData, ProductSuiteContent } from "@/website/types/products";
import { comingSoonHrefs as soon, postSalesHref } from "../../data/siteLinks";

const hero: HeroSectionData = {
  eyebrow: "Our Products",
  title: { start: "Software for", accent: "Every Stage", end: "of a Real Estate Sale" },
  description:
    "Capture enquiries, manage bookings, run your HR and talk to customers on WhatsApp, with tools built for the way real estate teams work.",
};

const suite: ProductSuiteContent = {
  accent: "Intelligent Technology Solutions",
  title: "for the Real Estate",
  description: "Four products that share one record of every customer, from the first enquiry to the keys being handed over.",
  products: [
    {
      name: "Pre-Sales (CRM) / LMS",
      tag: "Capture",
      description: "Capture enquiries from every portal and ad, assign them by your rules and follow up before a lead goes cold.",
      icon: "capture",
      preview: {
        kind: "rows",
        rows: [
          { label: "New lead captured", value: "Website enquiry" },
          { label: "Auto-assigned", value: "Sales executive" },
          { label: "Site visit", value: "Scheduled", tone: "positive" },
        ],
      },
      link: { label: "Explore Pre-Sales", href: soon.preSales },
    },
    {
      name: "Post-Sales (CRM)",
      tag: "Close",
      description: "Software that walks you through each stage of buying and selling, until the lead completes its life cycle.",
      icon: "handshake",
      preview: {
        kind: "checklist",
        items: [
          { label: "Booking and unit details", done: true },
          { label: "Price and transactions", done: true },
          { label: "Approvals and handover", done: false },
        ],
      },
      link: { label: "Explore Post-Sales", href: postSalesHref },
    },
    {
      name: "HRM",
      tag: "People",
      description: "Custom software for HR departments, helping your team hire the best talent and maintain discipline in the office.",
      icon: "people",
      preview: { kind: "chips", items: ["Hire the best talent", "Office discipline", "Employee attendance & leave management"] },
      link: { label: "Explore HRM", href: soon.hrms },
    },
    {
      name: "WhatsApp Business API",
      tag: "Connect",
      description: "Use our WhatsApp Business API services to easily connect with your customers and keep them updated.",
      icon: "chat",
      tone: "mint",
      preview: {
        kind: "chat",
        messages: [
          { text: "Hi, can I visit the site this weekend?", from: "customer" },
          { text: "Sure. Which day suits you, Saturday or Sunday?", from: "business" },
          { text: "Saturday, please", from: "customer" },
        ],
      },
      link: { label: "Explore WhatsApp API", href: soon.whatsapp },
    },
  ],
};

const faq: FaqContent = {
  title: "Frequently Ask",
  accent: "Questions",
  description: "Answers to common questions about IQSetters products, how they work together and how we help you get started.",
  items: [
    {
      question: "Which IQSetters product should we start with?",
      answer:
        "Start with Pre-Sales if your priority is capturing and following up enquiries, and with Post-Sales if you need to manage bookings, payments and handover. Many teams use both, so a lead moves from enquiry to possession in one system.",
    },
    {
      question: "Do the products work together?",
      answer:
        "Yes. A closed lead passes from Pre-Sales to Post-Sales with its full history, WhatsApp updates can be sent from the CRM, and HRM keeps your team’s attendance and leave in the same place.",
    },
    {
      question: "Can the software be customised for our business?",
      answer:
        "Stages, roles and approvals are set up to match how you already work. If you need something the products don’t cover, our team can build custom software for you.",
    },
    {
      question: "Is there a mobile app?",
      answer:
        "Yes. The IQLMS and IQLMS Lite apps put your leads, tasks and call logs on your phone, so your team can work from the office or on site.",
    },
    {
      question: "Do you help with setup and training?",
      answer:
        "Yes. We set up the product with you, train your team and stay available afterwards, with support 24 hours a day, every day of the week.",
    },
  ],
};

export const productsPageContent: ProductsPageData = { hero, suite, faq };
