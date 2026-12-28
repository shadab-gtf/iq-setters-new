import type { Metadata } from "next";
import ContactPageContent from "@/website/components/contact/ContactPageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Contact Us | IQ Setters",
  description: "Talk to IQSetters sales or support, call our teams in India and the UK, send us a message, or visit our offices in Noida, Gurgaon and Edinburgh.",
};

export default async function ContactPage() {
  const { contact } = await getWebsiteData();
  return <ContactPageContent data={contact} />;
}
