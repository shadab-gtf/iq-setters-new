import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import type { SiteLink } from "@/website/types/navigation";

export interface CtaBannerContent {
  title: string;
  description: string;
  action: SiteLink;
}

interface CtaBannerProps {
  content: CtaBannerContent;
  /** Section id; the heading id is derived from it. */
  id: string;
  className?: string;
}

/** A blush call-to-action panel closing a page: title and line on the left, one button on the right. */
export default function CtaBanner({ content, id, className = "bg-white pb-[clamp(60px,8.33vw,120px)]" }: CtaBannerProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <div className="site-container">
        <div
          data-rise-reveal
          className="grid gap-7 rounded-[var(--figma-radius-20)] border border-(--figma-red-10) bg-blush px-[clamp(24px,4.5vw,64px)] py-[clamp(32px,4.5vw,64px)] md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10"
        >
          <div>
            <h2 id={headingId} className="text-[clamp(24px,2.4vw,32px)]/[1.2] font-medium tracking-[-0.02em] text-ink">{content.title}</h2>
            <p className="mt-3 text-[clamp(15px,1.2vw,17px)]/6 font-light text-muted">{content.description}</p>
          </div>
          <ButtonLink href={content.action.href} className="justify-self-start">{content.action.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
