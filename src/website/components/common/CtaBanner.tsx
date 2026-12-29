import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import type { ReactNode } from "react";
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
  /** Optional decorative icon shown in a white tile before the title. */
  icon?: ReactNode;
}

/** A blush call-to-action panel closing a page: title and line on the left, one button on the right. */
export default function CtaBanner({ content, id, icon, className = "bg-white pb-[clamp(60px,8.33vw,120px)]" }: CtaBannerProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <div className="site-container">
        <div
          data-rise-reveal
          className="grid gap-7 rounded-[var(--figma-radius-20)] border border-(--figma-red-10) bg-blush px-[clamp(24px,4.5vw,64px)] py-[clamp(32px,4.5vw,64px)] md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10"
        >
          <div className={icon ? "flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-[clamp(20px,2.2vw,32px)]" : undefined}>
            {icon && (
              <span aria-hidden="true" className="grid size-[clamp(56px,5vw,72px)] shrink-0 place-items-center rounded-[var(--figma-radius-10)] bg-white text-brand-red">
                {icon}
              </span>
            )}
            <div className="min-w-0">
              <h2 id={headingId} className="text-[clamp(24px,2.4vw,32px)]/[1.2] font-medium tracking-[-0.02em] text-ink">{content.title}</h2>
              <p className="mt-3 text-[clamp(15px,1.2vw,17px)]/6 font-light text-muted">{content.description}</p>
            </div>
          </div>
          <ButtonLink href={content.action.href} className="justify-self-start">{content.action.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
