import { SiteImage } from "@/website/components/common/SiteImage";
import { Card } from "@/website/components/common/Card";
import OverviewHeader from "@/website/components/common/typography/OverviewHeader";
import Para from "@/website/components/common/typography/Para";
import type { ValuesContent } from "@/website/types/about";

export default function ValuesSection({ content }: { content: ValuesContent }) {
  return (
    <section id="values" aria-labelledby="values-heading" className="bg-page pb-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <OverviewHeader
          id="values-heading"
          accent={content.accent}
          title={content.title}
          description={content.description}
          variant="compact"
        />
        {/* Three cards on the first row, the rest centred below. */}
        <ul className="mx-auto mt-[clamp(40px,3.5vw,50px)] flex max-w-[1008px] flex-wrap justify-center gap-[clamp(16px,2.5vw,36px)]" role="list">
          {content.items.map((item) => (
            <Card
              as="li"
              key={item.title}
              data-rise-reveal
              className="flex min-h-[300px] w-full flex-col border border-(--figma-stat-art-border) bg-page px-7 pt-8 pb-10 [--card-radius:var(--figma-radius-20)] shadow-[0_1px_20px_var(--figma-shadow-05)] transition-colors duration-200 hover:border-[color-mix(in_srgb,var(--figma-red)_40%,transparent)] sm:w-[calc(50%_-_18px)] lg:min-h-[340px] lg:w-[312px]"
            >
              <SiteImage src={item.icon} alt="" width={48} height={48} unoptimized className="size-12" />
              <h3 className="mt-7 min-h-[2lh] max-w-[230px] text-lg/[26px] font-normal tracking-[0.2px] text-ink">{item.title}</h3>
              <Para variant="inherit" className="mt-[52px] max-w-[235px] text-xs/[18px] text-muted">
                {item.description}
              </Para>
            </Card>
          ))}
        </ul>
      </div>
    </section>
  );
}
