import "server-only";

import { cache } from "react";
import { sanitizeArticleHtml } from "@/website/lib/sanitize-article";
import { blogArticleLabels, blogListContent, blogPosts, blogTopics } from "@/website/services/blog/data/blogData";
import type { BlogData, BlogPost } from "@/website/types/blog";

/** Every post, newest first, with its HTML body sanitised once here, before any page can render it. */
const sortedPosts: readonly BlogPost[] = [...blogPosts]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((post) => ({ ...post, content: sanitizeArticleHtml(post.content) }));

export const getBlogData = cache(async (): Promise<BlogData> => ({
  list: blogListContent,
  topics: blogTopics,
  posts: sortedPosts,
  article: blogArticleLabels,
}));

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  return sortedPosts.find((post) => post.slug === slug);
}

/** Other posts to read next: the same topic first, then the newest of the rest. */
export function getRelatedPosts(post: BlogPost, limit = 6): BlogPost[] {
  const others = sortedPosts.filter((candidate) => candidate.slug !== post.slug);
  const sameTopic = others.filter((candidate) => candidate.topic === post.topic);
  const rest = others.filter((candidate) => candidate.topic !== post.topic);
  return [...sameTopic, ...rest].slice(0, limit);
}

export function getTopicLabel(topicId: string) {
  return blogTopics.find((topic) => topic.id === topicId)?.label ?? topicId;
}
