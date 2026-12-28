import type { Metadata } from "next";
import BlogListContent from "@/website/components/blog/BlogListContent";
import { getWebsiteData } from "@/website/services/websiteService";

export const metadata: Metadata = {
  title: "Blog | IQ Setters",
  description: "Ideas and practical advice from the iQSetters team on websites, SEO, analytics, mobile apps and running a business online.",
};

export default async function BlogsPage() {
  const { blog } = await getWebsiteData();
  return <BlogListContent data={blog} />;
}
