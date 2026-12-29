import type { LegalPageData } from "@/website/types/legal";
import { privacyPolicyHref } from "../../data/siteLinks";
import { askSupport, p, relatedPolicies } from "./shared";

export const termsPageContent: LegalPageData = {
  hero: {
    eyebrow: "Terms of use",
    title: { start: "The", accent: "Terms", afterAccent: " for Using", end: "Our Website and Services." },
    description: "The rules that govern your access to and use of the IQSetters website and services.",
  },
  document: {
    label: "Terms of use",
    contentsLabel: "Contents",
    headings: "compact",
    intro:
      "IQSetters welcomes you! Your access to and use of our website and services are governed by these Terms of Use. You accept these terms by visiting or using our website. Please do not access or use our website if you disagree with these terms.",
    sections: [
      {
        id: "use-of-our-website",
        title: "Use of Our Website",
        blocks: [
          p("Please only use our services and website for legitimate reasons. You promise not to use this website in any way that could get you in trouble with the law or other rules."),
        ],
      },
      {
        id: "intellectual-property",
        title: "Intellectual Property",
        blocks: [
          p("IQSetters or its licensors own all content on this website, including text, graphics, logos, pictures, and software, and copyright laws protect it. Without our prior written approval, you are not permitted to use, reproduce, or distribute any content from our website."),
        ],
      },
      {
        id: "privacy-policy",
        title: "Privacy Policy",
        blocks: [
          p("Our privacy policy sets forth the guidelines for gathering, using, and disclosing your data. You agree to the terms of our privacy policy by using our website."),
        ],
        link: { label: "Read the privacy policy", href: privacyPolicyHref },
      },
      {
        id: "disclaimer-of-guarantees",
        title: "Disclaimer of Guarantees",
        blocks: [
          p("There are no express or implied guarantees of any kind, and our website and services are offered \u201cas is\u201d and \u201cas available\u201d without qualification. We do not guarantee the continuous operation or error-free operation of our website."),
        ],
      },
      {
        id: "limitation-of-liability",
        title: "Limitation of Liability",
        blocks: [
          p("By using our website or services, you are not allowing IQSetters to be held responsible for any direct, indirect, incidental, special, or consequential damages."),
        ],
      },
      {
        id: "indemnification",
        title: "Indemnification",
        blocks: [
          p("As a condition of using our website or services, you agree to indemnify and keep IQSetters blameless against all claims, losses, liabilities, damages, costs, or expenditures."),
        ],
      },
      {
        id: "governing-law",
        title: "Governing Law",
        blocks: [
          // TODO(legal): confirm the jurisdiction; the design left "[Your Jurisdiction]" as a placeholder.
          p("Without respect to its conflict of law provisions, the laws of India shall govern and be construed in line with these Terms of Use."),
        ],
      },
      {
        id: "modifications-to-terms",
        title: "Modifications to Terms",
        blocks: [
          p("We retain the right to make any changes to or revisions to these Terms of Use. Any modifications will take effect as soon as they are posted on our website. You agree to any modifications posted on our website by continuing to use it after they have been posted."),
        ],
      },
    ],
  },
  related: relatedPolicies("privacy", "refund", "pricing"),
  contact: askSupport("Questions about these terms?", "Question about the Terms of Use"),
};
