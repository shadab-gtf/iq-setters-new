import { SiteImage } from "@/website/components/common/SiteImage";
import { formatDate } from "@/website/lib/format-date";
import { blogPostHref } from "@/website/services/data/siteLinks";
import type { BlogPost } from "@/website/types/blog";

interface FeaturedPostProps {
  post: BlogPost;
  topicLabel: string;
  label: string;
}

/** The opening words of a title, about two fifths of it, show in red. */
function splitTitle(title: string) {
  const words = title.split(" ");
  const cut = Math.max(1, Math.round(words.length * 0.4));
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")] as const;
}

/** The lead article above the list: a wide illustration with its topic, then the date, author and title. */
export function FeaturedPost({ post, topicLabel, label }: FeaturedPostProps) {
  const [accent, rest] = splitTitle(post.title);

  return (
    <section aria-label={label} className="bg-white pt-[clamp(48px,6vw,96px)]">
      <article className="group/post site-container relative">
        <div className="relative">
          <div data-clip-reveal="zoom" className="aspect-[16/10] overflow-clip rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) bg-page md:aspect-[1280/640]">
            <SiteImage
              src={post.image.src}
              alt={post.image.alt}
              width={1600}
              height={1000}
              sizes="(min-width: 1360px) 1280px, 94vw"
              loading="eager"
              className="block size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/post:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover/post:scale-100"
            />
          </div>
          <span className="absolute top-[clamp(14px,2vw,28px)] left-[clamp(14px,2vw,28px)] rounded-pill bg-white px-3.5 py-1.5 text-[12px]/4 tracking-[1px] text-brand-red-text uppercase shadow-[0_6px_20px_-10px_rgb(0_35_75/0.35)]">
            {topicLabel}
          </span>
        </div>
        <div data-rise-reveal className="mt-[clamp(20px,2.4vw,32px)] max-w-[1040px]">
          <p className="text-[14px]/5 font-light text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true" className="mx-2">·</span>
            By {post.author}
          </p>
          <h2 className="mt-3 text-[clamp(28px,3.6vw,52px)]/[1.15] font-normal tracking-[-0.02em] text-ink">
            <a
              href={blogPostHref(post.slug)}
              className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            >
              <span className="text-brand-red">{accent}</span> <span className="transition-colors duration-300 group-hover/post:text-brand-red-text motion-reduce:transition-none">{rest}</span>
            </a>
          </h2>
        </div>
      </article>
    </section>
  );
}
