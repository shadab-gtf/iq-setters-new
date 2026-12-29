import type { Metadata } from "next";
import PostSalesPageContent from "@/website/components/products/PostSalesPageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Post-Sales LMS for Real Estate | IQ Setters",
  description:
    "Manage bookings, unit allotment, payment plans, multi-level approvals, documents and handover in one post-sales CRM built for real estate.",
};

export default async function PostSalesPage() {
  const { postSales } = await getWebsiteData();
  return <PostSalesPageContent data={postSales} />;
}
