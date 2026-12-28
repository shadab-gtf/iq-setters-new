import OverviewHeader from "@/website/components/common/typography/OverviewHeader";
import { FaqAccordion } from "@/website/components/faq/FaqAccordion";
import type { FaqContent } from "@/website/types/faq";

interface FaqProps {
  content: FaqContent;
  /**
   * Unique section id on the page, used for anchor links (e.g. `/#faq`).
   * The heading id and the accordion group name are derived from it, so
   * several FAQ sections on one page do not clash.
   */
  id?: string;
  /** Index of the question open on first render; `null` keeps all closed. */
  defaultOpen?: number | null;
  /** Extra classes for the section, e.g. a different background. */
  className?: string;
}

export default function FaqSection({ content, id = "faq", defaultOpen = 0, className = "bg-blush" }: FaqProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${className} py-[clamp(60px,8.33vw,120px)] lg:pb-[clamp(60px,calc(8.33vw-4px),116px)]`}
    >
      <div className="site-container">
        <OverviewHeader
          id={headingId}
          title={content.title}
          accent={content.accent}
          accentPosition="last"
          description={content.description}
          variant="compact"
          inline
        />
        <FaqAccordion
          items={content.items}
          group={`${id}-questions`}
          defaultOpen={defaultOpen}
          className="mx-auto mt-[clamp(40px,4.73vw,68px)] max-w-[817px]"
        />
      </div>
    </section>
  );
}
