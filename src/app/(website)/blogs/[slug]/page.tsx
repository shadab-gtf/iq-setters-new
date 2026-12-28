import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticleContent from "@/website/components/blog/BlogArticleContent";
import { getBlogData, getBlogPost, getRelatedPosts, getTopicLabel } from "@/website/services/blog/blogService";
import { blogPostHref } from "@/website/services/data/siteLinks";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const { posts } = await getBlogData();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getBlogPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} | IQ Setters`,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: post.image.src, width: 1600, height: 1000, alt: post.image.alt }],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getBlogPost((await params).slug);
  if (!post) notFound();
  const { article } = await getBlogData();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: post.image.src,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: "IQSetters" },
    mainEntityOfPage: blogPostHref(post.slug),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <BlogArticleContent post={post} related={getRelatedPosts(post)} labels={article} topicLabel={getTopicLabel} />
    </>
  );
}
