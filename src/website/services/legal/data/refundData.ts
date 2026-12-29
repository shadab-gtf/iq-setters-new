import type { LegalPageData } from "@/website/types/legal";
import { askSupport, p, relatedPolicies } from "./shared";

export const refundPageContent: LegalPageData = {
  hero: {
    eyebrow: "Return policy",
    title: { start: "Our", accent: "Refund", afterAccent: " and", end: "Cancellation Policy." },
    description: "How subscription fees, payments, invoices and taxes work for IQSetters services.",
  },
  highlights: {
    label: "Key terms at a glance",
    items: [
      { icon: "wallet", value: "In advance", description: "Subscription fees are paid before each billing cycle starts." },
      { icon: "clock", value: "10 days", description: "To pay an invoice, unless your Order Form says otherwise." },
      { icon: "percent", value: "1.5% a month", description: "Interest on late payments, or the legal maximum if higher." },
      { icon: "calendar", value: "30 days\u2019 notice", description: "In writing to downgrade, subject to mutual agreement." },
    ],
  },
  document: {
    label: "Refund and cancellation policy",
    contentsLabel: "Contents",
    headings: "display",
    sections: [
      {
        id: "subscription-fees",
        title: "Subscription Fees",
        blocks: [
          p("Towards Subscription Services, you will pay the Subscription Fees set out in the relevant Order Form. The Subscription Fees will remain fixed during the Subscription Term unless:"),
          {
            type: "list",
            items: [
              "there is an overuse of the Subscription Services, whereby you exceed the maximum User or other applicable limits, as set out in the relevant Order Form;",
              "you upgrade products or base packages;",
              "or you subscribe to additional or new features or new packages or products, including additional contacts.",
            ],
          },
          p("In case of overuse of Subscription Services, we shall be entitled to charge an additional fee for such overuse on a pro-rata basis. You will also be provided an option to modify the relevant Order Form and enhance the permitted usage limits prospectively. Additional fees for new features or additional Subscription Services will be charged pro-rata for the remainder of the Subscription Term."),
          p("Subscription enables you to use the Subscription Services during the Subscription Term. In case usage of the Subscription Services is below the limitations set out in the relevant Order Form or in case you discontinue use of the Subscription Services during the Subscription Term, we will not be liable to refund any Subscription Fees."),
          p("The Subscription Fees will remain unchanged during the Subscription Term of the Order Form and be subject to escalation only at the time of each renewal, at the rate set out in the relevant Order Form. Any downgrades to the product or base package as agreed to in the Order Form must be intimated by you with a minimum 30 days\u2019 prior written notice and is subject to mutual agreement."),
        ],
      },
      {
        id: "payment-terms",
        title: "Payment Terms",
        blocks: [
          p("All Subscription Fees are due and payable in advance throughout the Subscription Term, prior to the commencement of the relevant Billing Cycle, as set out in the relevant Order Form. All fees for Consulting Services shall be due and payable prior to the commencement of the Consulting Services pursuant to the relevant Order Form."),
          p("In case Subscription Services are being procured for only a portion of a month during initiation of Services, the Subscription Fees will be charged pro-rata. All other payment terms shall be as set out in the relevant Order Form."),
          {
            type: "callout",
            text: "Service Fees are non-refundable and payment obligations under an Order Form are non-cancellable unless expressly set out otherwise in the relevant Order Form.",
          },
        ],
      },
      {
        id: "invoicing",
        title: "Invoicing",
        blocks: [
          p("We will invoice you prior to the beginning of the initial Subscription Term and prior to the delivery of Consulting Services. All amounts invoiced are due and payable within 10 (Ten) days from the date of the invoice, unless otherwise specified in the relevant Order Form."),
          p("In case of delayed payments, we will be entitled to apply interest at (i) 1.5% (one-point five percent) per month; or (ii) the maximum permissible under law, whichever is higher."),
        ],
      },
      {
        id: "taxes",
        title: "Taxes",
        blocks: [
          p("All Service Fees are exclusive of applicable taxes, levies, cesses and other charges applicable thereon, which shall be borne by the Customer."),
          p("If Customer is required to deduct or withhold any tax, Customer will pay the amount deducted or withheld as required by law and pay IQSetters an additional amount so that it receives payment in full as if there were no deduction or withholding."),
        ],
      },
    ],
  },
  related: relatedPolicies("privacy", "terms", "pricing"),
  contact: askSupport("Questions about this policy?", "Question about the Refund and Cancellation Policy"),
};
