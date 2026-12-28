import type { CtaBannerContent } from "@/website/components/common/CtaBanner";
import type { HeroSectionData } from "@/website/types/hero";

export interface BlogTopic {
  id: string;
  label: string;
}

export interface BlogPost {
  slug: string;
  /** A BlogTopic id. */
  topic: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  author: string;
  title: string;
  /** The title split for the detail hero; `accent` shows in red. */
  heroTitle: { start: string; accent: string; end: string };
  /** One or two sentences for cards, metadata and search results. */
  excerpt: string;
  image: { src: string; alt: string };
  /** The large opening paragraph. */
  lead: string;
  /**
   * The article body as HTML, the shape a CMS or rich-text editor hands over. It is sanitised on the server
   * (see sanitizeArticleHtml) before it reaches the page, so only an allowlist of tags and attributes survives.
   */
  content: string;
  cta: CtaBannerContent;
}

export interface BlogListContent {
  hero: HeroSectionData;
  featuredSlug: string;
  featuredLabel: string;
  articlesTitle: string;
  allLabel: string;
  perPage: number;
  emptyMessage: string;
}

export interface BlogArticleLabels {
  writtenBy: string;
  published: string;
  topic: string;
  copyLink: string;
  copied: string;
  share: string;
  relatedAccent: string;
  relatedTitle: string;
  previous: string;
  next: string;
  backToBlog: string;
}

export interface BlogData {
  list: BlogListContent;
  topics: readonly BlogTopic[];
  posts: readonly BlogPost[];
  article: BlogArticleLabels;
}
