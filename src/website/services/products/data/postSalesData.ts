import "server-only";

import type { HeroSectionData } from "@/website/types/hero";
import type { BookingFlowContent, PartnerContent, PostSalesPageData } from "@/website/types/products";
import type { ValuesContent } from "@/website/types/about";
import type { FaqContent } from "@/website/types/faq";
import { automationContent } from "../../home/data/homeData";
import { integrationsContent } from "../../home/data/journeyData";
import { supportContent, technologyContent } from "../../home/data/sectionData";

const icon = (name: string) => `/design/products/${name}`;

const hero: HeroSectionData = {
  eyebrow: "Post-Sales LMS",
  title: { start: "Streamlining", accent: "Post-Sales", end: "Management with Intelligent CRM" },
  description:
    "Simplify post-sales operations with iQSetters’ intelligent CRM solutions, ensuring greater efficiency, seamless communication and enhanced customer experiences.",
};

const booking: BookingFlowContent = {
  accent: "From Booking to Closure,",
  title: "Nothing Slips.",
  description:
    "Manage every post-sales milestone with precision, streamlined workflows and complete visibility across the customer journey.",
  stepLabel: "Step",
  stages: [
    {
      title: "Booking & Unit Details",
      summary: "Booking Login Management & Inventory Allocation",
      module: "Post-Sales LMS Module",
      badge: "Role-Audited",
      heading: "Booking Login Management & Inventory Allocation",
      description: "Capture complete unit details, co-applicant records and booking logins immediately when a deal closes on site.",
      status: "Notifications & Reminders Active",
      record: {
        title: "Booking Record #BK-2048",
        state: "Allotted",
        fields: [
          { label: "Unit & Tower", value: "Tower B · Unit 1402 (3 BHK)" },
          { label: "Applicants", value: "Primary + Co-Applicant KYC Linked" },
          { label: "Pass-On Handoff", value: "Pre-Sales → Post-Sales Desk Cleared" },
        ],
        checks: [
          { label: "Sales Desk", value: "Verified", tone: "positive" },
          { label: "Finance", value: "Milestone Synced" },
          { label: "Docs", value: "Audit Logged" },
        ],
        stageLabel: "Booking Login & Inventory Allocated",
        note: "Audit Ready",
      },
    },
    {
      title: "Price & Transactions",
      summary: "Price Module & Financial Transaction Oversight",
      module: "Price Module",
      badge: "Finance-Linked",
      heading: "Price Module & Financial Transaction Oversight",
      description: "Set the price and payment plan for each unit, raise demand letters on every milestone and match receipts as they arrive.",
      status: "Payment Reminders Scheduled",
      record: {
        title: "Payment Schedule #BK-2048",
        state: "On Track",
        fields: [
          { label: "Agreement Value", value: "₹1.42 Cr incl. PLC & Parking" },
          { label: "Next Milestone", value: "Slab 4 · Due 15 January" },
          { label: "Received", value: "₹56.8 L · 40% Collected" },
        ],
        checks: [
          { label: "Demand Letter", value: "Sent", tone: "positive" },
          { label: "Receipts", value: "Reconciled" },
          { label: "Interest", value: "None Due" },
        ],
        stageLabel: "Payment Plan Active",
        note: "Ledger Balanced",
      },
    },
    {
      title: "Multi-Level Approvals",
      summary: "Department, Location & Project Approval Workflows",
      module: "Approvals Module",
      badge: "Rule-Based",
      heading: "Department, Location & Project Approval Workflows",
      description: "Send discounts, plan changes and cancellations through the approvers you choose, in order, with every decision on record.",
      status: "Approver Alerts On",
      record: {
        title: "Approval Request #AP-311",
        state: "In Review",
        fields: [
          { label: "Request", value: "Payment Plan Change" },
          { label: "Route", value: "Sales → Finance → Project Head" },
          { label: "Location", value: "Noida · Sector 150" },
        ],
        checks: [
          { label: "Sales Head", value: "Approved", tone: "positive" },
          { label: "Finance", value: "Approved", tone: "positive" },
          { label: "Project Head", value: "Pending", tone: "pending" },
        ],
        stageLabel: "Awaiting Final Approval",
        note: "Decisions Logged",
      },
    },
    {
      title: "Documents & Handover",
      summary: "File Submission, Record Upload & Audit Storage",
      module: "Documents Module",
      badge: "Audit-Stored",
      heading: "File Submission, Record Upload & Audit Storage",
      description: "Collect agreements, KYC and NOCs against each booking, keep them in one audit-ready file and hand over possession on time.",
      status: "Handover Checklist Complete",
      record: {
        title: "Handover File #BK-2048",
        state: "Ready",
        fields: [
          { label: "Agreement", value: "Registered · Uploaded" },
          { label: "Possession", value: "Letter Issued" },
          { label: "Snag List", value: "0 Open Items" },
        ],
        checks: [
          { label: "KYC", value: "Stored", tone: "positive" },
          { label: "NOC", value: "Uploaded", tone: "positive" },
          { label: "Keys", value: "Handed Over", tone: "positive" },
        ],
        stageLabel: "Possession & Handover Closed",
        note: "Audit Ready",
      },
    },
  ],
};

const values: ValuesContent = {
  accent: "More Than Software.",
  title: "A Smarter Way to Sell Real Estate.",
  description:
    "iQSetters LMS helps bring people, processes and information together so your business can operate with greater clarity and efficiency.",
  items: [
    {
      title: "Improve Sales Conversion",
      description: "Identify promising prospects and support timely engagement throughout the sales journey.",
      icon: icon("icon-conversion.svg"),
    },
    {
      title: "Reduce Manual Work",
      description: "Simplify repetitive processes through automated lead allocation and structured workflows.",
      icon: icon("icon-manual-work.svg"),
    },
    {
      title: "Focus on Sales-Ready Leads",
      description: "Help your team prioritize opportunities based on customer interest and requirements.",
      icon: icon("icon-ready-leads.svg"),
    },
    {
      title: "Improve Team Productivity",
      description: "Give executives clear ownership of leads, activities and follow-up responsibilities.",
      icon: "/design/about/icon-value-security.svg",
    },
    {
      title: "Increase Business Visibility",
      description: "Monitor sales activities, lead sources and operational performance from one platform.",
      icon: icon("icon-visibility.svg"),
    },
  ],
};

const partner: PartnerContent = {
  accent: "A Lead Management Partner",
  title: "That Understands Real Estate",
  description:
    "At iQSetters, our real estate-focused LMS adapts to your business with customizable features, smart automation and powerful reporting to streamline operations.",
  cards: [
    {
      title: "Grows with your sales",
      description: "Capture leads automatically, assign them instantly and see which sources convert.",
      art: { kind: "growth", flowLabel: "Lead flow", chip: "New lead", cursor: "Sales head" },
    },
    {
      title: "Fully customisable",
      description: "Stages, roles and approvals set up to match how your business already works.",
      art: {
        kind: "workflow",
        code: ['stage: "Booking"', '  assign: "auto"', "  notify: true", "approval:", '  level: "department"', '  level: "project"', "roles:", "  sales, accounts"],
        chip: "Your workflow",
      },
    },
    {
      title: "A team that stays",
      description: "Support with functionality and processing long after onboarding.",
      art: { kind: "team", message: "Need help with a report.", reply: "We’re on it.", avatars: ["Dev", "QA", "UX", "CS"] },
    },
    {
      title: "Ready-made or custom",
      description: "Start with our platform products or have software built for your exact needs.",
      art: { kind: "modules", modules: ["Pre-Sales", "Post-Sales", "HRM"], cursor: "Project team" },
    },
  ],
};

const faq: FaqContent = {
  title: "Frequently Ask",
  accent: "Questions",
  description: "Answers to common questions about the iQSetters Post-Sales LMS: bookings, payments, approvals and handover.",
  items: [
    {
      question: "What does a post-sales CRM do for a real estate business?",
      answer:
        "It manages everything after a booking: unit allotment, applicants, payment schedules, demand letters, approvals, documents and handover. Your sales, finance and CRM teams work from the same record, so nothing depends on spreadsheets or memory.",
    },
    {
      question: "How does a booking move from pre-sales to post-sales?",
      answer:
        "When a deal closes, the customer, co-applicant and unit details pass to the post-sales desk with the booking. Nobody re-enters data, and the full history of the lead stays attached to the booking.",
    },
    {
      question: "Can it manage payment plans and demand letters?",
      answer:
        "Yes. Set the price and payment plan for each unit, raise demand letters as milestones fall due, record receipts and send reminders before payments are due.",
    },
    {
      question: "Can we set our own approval rules?",
      answer:
        "Yes. Approvals can be routed by department, location and project, in the order you choose. Every decision is logged with who made it and when.",
    },
    {
      question: "Who can see customer and payment details?",
      answer:
        "Access is set by role, so each team sees only what it needs, and actions on a booking are kept in an audit trail. Contact our support team for details about the controls available for your setup.",
    },
  ],
};

export const postSalesPageContent: PostSalesPageData = {
  hero,
  booking,
  automation: automationContent,
  integrations: integrationsContent,
  values,
  partner,
  technology: technologyContent,
  support: supportContent,
  faq,
};
