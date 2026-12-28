import { BlogBoard } from "@/website/components/blog/BlogBoard";
import { BlogCard } from "@/website/components/blog/BlogCard";
import { FeaturedPost } from "@/website/components/blog/FeaturedPost";
import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import Heading from "@/website/components/common/typography/Heading";
import { RevealWords } from "@/website/components/common/motion/RevealWords";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import { blogHref } from "@/website/services/data/siteLinks";
import type { BlogData } from "@/website/types/blog";

const ARTICLES_ID = "articles";

export default function BlogListContent({ data }: { data: BlogData }) {
  const { list, topics, posts } = data;
  const topicLabel = new Map(topics.map((topic) => [topic.id, topic.label]));
  const featured = posts.find((post) => post.slug === list.featuredSlug) ?? posts[0];
  const rest = posts.filter((post) => post.slug !== featured.slug);

  return (
    <>
      <HeroSection variant="page" content={list.hero} />
      <FeaturedPost post={featured} topicLabel={topicLabel.get(featured.topic) ?? ""} label={list.featuredLabel} />
      <section id={ARTICLES_ID} aria-labelledby="articles-heading" className="scroll-mt-28! bg-white pt-[clamp(64px,8vw,120px)] pb-[clamp(60px,8.33vw,120px)]">
        <div className="site-container">
          <BlogBoard
            heading={
              <RevealGroup className="shrink-0">
                <Heading id="articles-heading" reveal="heading">
                  <RevealWords>{list.articlesTitle}</RevealWords>
                </Heading>
              </RevealGroup>
            }
            topics={topics}
            allLabel={list.allLabel}
            perPage={list.perPage}
            emptyMessage={list.emptyMessage}
            anchorId={ARTICLES_ID}
            basePath={blogHref}
            items={rest.map((post) => ({
              slug: post.slug,
              topic: post.topic,
              card: (
                <BlogCard
                  post={post}
                  topicLabel={topicLabel.get(post.topic) ?? ""}
                  sizes="(min-width: 1360px) 622px, (min-width: 768px) 46vw, 94vw"
                />
              ),
            }))}
          />
        </div>
      </section>
      <ScrollEnhancements />
    </>
  );
}
