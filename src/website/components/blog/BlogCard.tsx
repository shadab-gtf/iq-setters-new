import { SiteImage } from "@/website/components/common/SiteImage";
import { formatDate } from "@/website/lib/format-date";
import { blogPostHref } from "@/website/services/data/siteLinks";
import type { BlogPost } from "@/website/types/blog";

interface BlogCardProps {
  post: BlogPost;
  topicLabel: string;
  sizes: string;
  /** Heading level for the title; h3 under a section heading by default. */
  as?: "h2" | "h3";
  /** Title size: "large" for the two-column list, "compact" for narrower rows such as the related slider. */
  size?: "large" | "compact";
}

/**
 * An article card: framed illustration, topic and date, title and author. The title link covers the whole card,
 * so the card is one tab stop and one link for screen readers.
 */
export function BlogCard({ post, topicLabel, sizes, as: Title = "h3", size = "large" }: BlogCardProps) {
  return (
    <article className="group/post relative flex h-full flex-col">
      <div className="aspect-[16/10] overflow-clip rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) bg-page transition-[border-color] duration-300 group-hover/post:border-(--figma-red-20) group-has-focus-visible/post:outline-2 group-has-focus-visible/post:outline-offset-4 group-has-focus-visible/post:outline-navy">
        <SiteImage
          src={post.image.src}
          alt=""
          width={1600}
          height={1000}
          sizes={sizes}
          draggable={false}
          className="block size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/post:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover/post:scale-100"
        />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="rounded-pill bg-red-tint px-2.5 py-1 text-[11px]/4 tracking-[0.5px] text-brand-red-text uppercase">{topicLabel}</span>
        <time dateTime={post.date} className="text-[13px]/5 font-light text-muted">
          {formatDate(post.date)}
        </time>
      </div>
      <Title
        className={
          size === "large"
            ? "mt-3 text-[clamp(22px,2.2vw,32px)]/[1.25] font-normal tracking-[-0.01em] text-ink"
            : "mt-3 text-[clamp(20px,1.7vw,24px)]/[1.3] font-normal tracking-[-0.01em] text-ink"
        }
      >
        <a
          href={blogPostHref(post.slug)}
          // Native link dragging would steal the pointer from carousels that hold this card.
          draggable={false}
          className="transition-colors duration-300 outline-none group-hover/post:text-brand-red-text after:absolute after:inset-0 after:content-[''] motion-reduce:transition-none"
        >
          {post.title}
        </a>
      </Title>
      <p className="mt-3 text-[14px]/5 font-light text-muted">By {post.author}</p>
    </article>
  );
}
