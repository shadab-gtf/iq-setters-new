import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import LeadHeading from "@/website/components/common/typography/LeadHeading";
import Para from "@/website/components/common/typography/Para";
import RevealPhoto from "@/website/components/culture/RevealPhoto";
import type { CultureIntroContent } from "@/website/types/culture";

export default function CultureIntroSection({ content }: { content: CultureIntroContent }) {
  const [main, ...side] = content.photos;

  return (
    <section id="culture" aria-labelledby="culture-heading" className="bg-white py-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-[clamp(48px,5vw,80px)]">
          <RevealGroup>
            <LeadHeading id="culture-heading" accent={content.accent} title={content.title} />
            <Para variant="inherit" reveal="copy" className="mt-6 max-w-[720px] text-base/[1.6] font-light text-muted md:mt-10">
              {content.description}
            </Para>
          </RevealGroup>

          <ul role="list" className="grid content-start">
            {content.stats.map((stat, index) => (
              <li key={stat.value} className="relative">
                {/* Rules between the rows draw in from the left. */}
                {index > 0 && <span data-rise-reveal="line" aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-(--figma-stat-border)" />}
                <div
                  data-rise-reveal
                  className={`grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] items-center gap-4 ${index === 0 ? "pb-6 lg:pb-8" : "py-6 lg:py-8"}`}
                >
                  <p className="text-[clamp(26px,2.4vw,32px)]/none font-normal tracking-[-0.02em] text-ink">{stat.value}</p>
                  <p className="text-[13px]/5 font-light text-muted">{stat.label}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Large photo on the left with two stacked beside it; on phones the pair sits side by side underneath. */}
        <div className="mt-[clamp(48px,8.5vw,140px)] grid grid-cols-2 gap-3 md:grid-cols-[minmax(0,1.93fr)_minmax(0,1fr)] md:grid-rows-2 md:gap-[clamp(16px,1.7vw,24px)]">
          <div className="col-span-2 aspect-[1222/764] md:col-span-1 md:row-span-2 md:aspect-auto">
            <RevealPhoto photo={main} sizes="(min-width: 1440px) 790px, (min-width: 768px) 62vw, 100vw" className="size-full" />
          </div>
          {side.map((photo) => (
            <div key={photo.src} className="aspect-[664/400]">
              <RevealPhoto photo={photo} sizes="(min-width: 1440px) 410px, (min-width: 768px) 32vw, 50vw" className="size-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
