import { ArticleBody } from "@/website/components/blog/ArticleBody";
import { ArticleShare } from "@/website/components/blog/ArticleShare";
import { BlogCard } from "@/website/components/blog/BlogCard";
import { RelatedSlider } from "@/website/components/blog/RelatedSlider";
import CtaBanner from "@/website/components/common/CtaBanner";
import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import { SiteImage } from "@/website/components/common/SiteImage";
import LeadHeading from "@/website/components/common/typography/LeadHeading";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import { formatDate } from "@/website/lib/format-date";
import type { BlogArticleLabels, BlogPost } from "@/website/types/blog";

interface BlogArticleContentProps {
  post: BlogPost;
  related: readonly BlogPost[];
  labels: BlogArticleLabels;
  topicLabel: (topicId: string) => string;
}

export default function BlogArticleContent({ post, related, labels, topicLabel }: BlogArticleContentProps) {
  const topic = topicLabel(post.topic);
  const published = formatDate(post.date, "long");
  const meta = [
    { term: labels.writtenBy, value: post.author },
    { term: labels.published, value: <time dateTime={post.date}>{published}</time> },
    { term: labels.topic, value: topic },
  ];

  return (
    <>
      <HeroSection
        variant="page"
        content={{ eyebrow: topic, title: { start: post.heroTitle.start, accent: post.heroTitle.accent, end: post.heroTitle.end }, description: `By ${post.author}, ${published}` }}
      />

      <article aria-labelledby="hero-title" className="bg-white">
        <div className="site-container pt-[clamp(40px,5vw,80px)]">
          <div data-clip-reveal="zoom" className="aspect-[16/10] overflow-clip rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) bg-page md:aspect-[1280/640]">
            <SiteImage
              src={post.image.src}
              alt={post.image.alt}
              width={1600}
              height={1000}
              sizes="(min-width: 1360px) 1280px, 94vw"
              loading="eager"
              className="block size-full object-cover"
            />
          </div>
        </div>

        <div className="site-container grid gap-10 pt-[clamp(40px,5vw,80px)] pb-[clamp(56px,7vw,104px)] lg:grid-cols-[minmax(220px,280px)_minmax(0,1fr)] lg:gap-[clamp(48px,7vw,120px)]">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <dl data-rise-reveal className="grid grid-cols-2 gap-x-6 border-t border-(--figma-stat-border) sm:grid-cols-3 lg:grid-cols-1">
              {meta.map(({ term, value }) => (
                <div key={term} className="border-b border-(--figma-stat-border) py-4 lg:py-5">
                  <dt className="text-[12px]/4 tracking-[1px] text-muted uppercase">{term}</dt>
                  <dd className="mt-1.5 text-[16px]/6 text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <div data-rise-reveal className="mt-6">
              <ArticleShare title={post.title} labels={labels} />
            </div>
          </aside>

          <ArticleBody lead={post.lead} html={post.content} />
        </div>
      </article>

      <CtaBanner id="article-cta" content={post.cta} />

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="overflow-x-clip bg-white pb-[clamp(60px,8.33vw,120px)]">
          <div className="site-container">
            <RelatedSlider
              labelledBy="related-heading"
              labels={{ previous: labels.previous, next: labels.next }}
              heading={
                <RevealGroup className="min-w-0">
                  <LeadHeading id="related-heading" accent={labels.relatedAccent} title={labels.relatedTitle} />
                </RevealGroup>
              }
              slides={related.map((item) => ({
                key: item.slug,
                card: <BlogCard post={item} topicLabel={topicLabel(item.topic)} size="compact" sizes="(min-width: 1360px) 410px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 82vw" />,
              }))}
            />
          </div>
        </section>
      )}
      <ScrollEnhancements />
    </>
  );
}
