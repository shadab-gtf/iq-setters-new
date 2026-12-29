import { Card } from "@/website/components/common/Card";
import OverviewHeader from "@/website/components/common/typography/OverviewHeader";
import { PartnerArt, partnerCardClass } from "@/website/components/products/PartnerArt";
import { PartnerMotion } from "@/website/components/products/PartnerMotion";
import type { PartnerContent } from "@/website/types/products";

/** Wide, narrow / narrow, wide: the two rows mirror each other on desktop. */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function PartnerSection({ content }: { content: PartnerContent }) {
  return (
    <section id="partner" aria-labelledby="partner-heading" className="bg-page py-[clamp(60px,6.95vw,100px)]">
      <div className="site-container">
        <OverviewHeader id="partner-heading" accent={content.accent} title={content.title} description={content.description} variant="compact" />
        <ul role="list" className="mx-auto mt-[clamp(40px,4.2vw,60px)] grid max-w-[1050px] gap-[clamp(16px,1.8vw,26px)] md:grid-cols-2 lg:grid-cols-12">
          {content.cards.map((card, index) => (
            <Card
              as="li"
              key={card.title}
              data-rise-reveal
              className={`${spans[index]} ${partnerCardClass} flex flex-col overflow-hidden border border-(--figma-stat-art-border) bg-[linear-gradient(180deg,color-mix(in_srgb,var(--figma-navy)_8%,var(--figma-page)),var(--figma-page)_72%)] [--card-radius:var(--figma-radius-20)]`}
            >
              <PartnerArt art={card.art} />
              <div className="px-7 pt-4 pb-8">
                <h3 className="text-[clamp(20px,1.7vw,23px)]/[1.3] font-normal text-ink">{card.title}</h3>
                <p className="mt-3 max-w-[400px] text-[15px]/[23px] font-light text-muted">{card.description}</p>
              </div>
            </Card>
          ))}
        </ul>
        <PartnerMotion sectionId="partner" />
      </div>
    </section>
  );
}
