import type { Metadata } from "next";
import ProductsPageContent from "@/website/components/products/ProductsPageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Products | IQ Setters",
  description:
    "Real estate software from IQSetters: Pre-Sales CRM, Post-Sales LMS, HRM and the WhatsApp Business API, sharing one record of every customer.",
};

export default async function ProductsPage() {
  const { products } = await getWebsiteData();
  return <ProductsPageContent data={products} />;
}
