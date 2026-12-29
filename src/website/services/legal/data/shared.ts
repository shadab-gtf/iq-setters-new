import type { CtaBannerContent } from "@/website/components/common/CtaBanner";
import type { LegalBlock, PolicyLink, RelatedPoliciesContent } from "@/website/types/legal";
import { pricingHref, privacyPolicyHref, refundPolicyHref, supportEmail, termsHref } from "../../data/siteLinks";

export const p = (text: string): LegalBlock => ({ type: "paragraph", text });

const policies = {
  privacy: { icon: "shield", title: "Privacy Policy", description: "How we gather, use and disclose your data.", href: privacyPolicyHref },
  terms: { icon: "file", title: "Terms of Use", description: "The rules for using our website and services.", href: termsHref },
  refund: { icon: "refresh", title: "Return Policy", description: "Our terms for returns and refunds.", href: refundPolicyHref },
  pricing: { icon: "receipt", title: "Pricing and plans", description: "What each CRM plan costs and includes.", href: pricingHref },
} satisfies Record<string, PolicyLink>;

/** "Other policies": the given cards, in order. */
export const relatedPolicies = (...keys: (keyof typeof policies)[]): RelatedPoliciesContent => ({
  accent: "Other",
  title: "policies",
  items: keys.map((key) => policies[key]),
});

/** The closing "Questions about this …?" banner, with an email subject naming the page. */
export const askSupport = (title: string, subject: string): CtaBannerContent => ({
  title,
  description: `Email us at ${supportEmail} and we\u2019ll help.`,
  action: { label: "Email support", href: `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}` },
});
