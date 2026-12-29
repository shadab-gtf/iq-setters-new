import OverviewHeader from "@/website/components/common/typography/OverviewHeader";
import { BookingFlowTabs } from "@/website/components/products/BookingFlowTabs";
import type { BookingFlowContent } from "@/website/types/products";

export default function BookingFlowSection({ content }: { content: BookingFlowContent }) {
  return (
    <section id="booking-flow" aria-labelledby="booking-flow-heading" className="bg-page pt-[clamp(60px,6.95vw,100px)] pb-[clamp(40px,4.2vw,60px)]">
      <div className="site-container">
        <OverviewHeader id="booking-flow-heading" accent={content.accent} title={content.title} description={content.description} variant="compact" />
        <div className="mx-auto max-w-[1176px]">
          <BookingFlowTabs stages={content.stages} stepLabel={content.stepLabel} />
        </div>
      </div>
    </section>
  );
}
