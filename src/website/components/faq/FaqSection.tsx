import { SiteImage } from "@/website/components/common/SiteImage";
import OverviewHeader from "@/website/components/common/typography/OverviewHeader";
import Para from "@/website/components/common/typography/Para";
import type { FaqContent } from "@/website/types/faq";

interface FaqProps {
  content: FaqContent;
}

export default function FaqSection({ content }: FaqProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-blush py-[clamp(60px,8.33vw,120px)] lg:pb-[clamp(60px,calc(8.33vw-4px),116px)]"
    >
      <div className="site-container">
        <OverviewHeader
          id="faq-heading"
          title={content.title}
          accent={content.accent}
          accentPosition="last"
          description={content.description}
          variant="compact"
          inline
        />
        <div className="mx-auto mt-[clamp(40px,4.73vw,68px)] grid max-w-[817px] gap-[clamp(14px,1.4vw,20px)]">
          {content.items.map(({ question, answer }, index) => (
            <details
              key={question}
              name="product-questions"
              open={index === 0}
              className="group rounded-(--figma-radius-16) border border-(--figma-gray-border) bg-(--figma-white-90) transition-colors duration-200 hover:border-[color-mix(in_srgb,var(--figma-red)_30%,transparent)] open:border-(--figma-red-20) open:bg-(--figma-white) open:shadow-[0_2px_10px_var(--figma-shadow-10)] motion-safe:disclosure-motion motion-reduce:transition-none"
            >
              <summary className="flex min-h-[clamp(64px,6vw,84px)] cursor-pointer list-none items-center justify-between gap-[18px] rounded-[inherit] px-[clamp(18px,2.25vw,32px)] py-3.5 text-[clamp(16px,1.3vw,18px)]/[1.375] tracking-[0.022em] text-(color:--figma-black) [font-weight:var(--figma-weight-regular)] [&::-webkit-details-marker]:hidden">
                {question}
                <span className="grid flex-[0_0_15px] place-items-center" aria-hidden="true">
                  <SiteImage className="group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-[280ms] motion-safe:ease-disclosure" src="/design/f93882ea6e28b4ce.svg" width={15} height={8} alt="" />
                </span>
              </summary>
              <div className="min-h-0 overflow-clip">
                <div className="mx-[clamp(18px,2.25vw,32px)] border-t border-transparent pt-[clamp(18px,2.04vw,29px)] pb-[clamp(20px,2.24vw,32px)] [border-image:url('/design/e0df8077fbb553ab.svg')_1_stretch]">
                  <Para>{answer}</Para>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
