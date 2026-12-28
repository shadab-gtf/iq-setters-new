import type { Metadata } from "next";
import FaqPageContent from "@/website/components/faq/FaqPageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "FAQs | IQ Setters",
  description:
    "Answers to common questions about IQSetters CRM: what it does, plans and pricing, GST, setup and migration, training, and how to reach support.",
};

export default async function FaqsPage() {
  const { faqs } = await getWebsiteData();

  // FAQ rich results: every question and answer, for search engines.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.browser.categories.flatMap((category) =>
      category.items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <FaqPageContent data={faqs} />
    </>
  );
}
