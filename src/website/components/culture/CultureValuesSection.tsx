import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import { RevealWords } from "@/website/components/common/motion/RevealWords";
import LeadHeading from "@/website/components/common/typography/LeadHeading";
import Para from "@/website/components/common/typography/Para";
import RevealPhoto from "@/website/components/culture/RevealPhoto";
import type { CultureValuesContent } from "@/website/types/culture";

const rule = "absolute inset-x-0 h-px origin-left bg-(--figma-stat-border)";

export default function CultureValuesSection({ content }: { content: CultureValuesContent }) {
  const last = content.values.length - 1;

  return (
    <section id="values" aria-labelledby="values-heading" className="bg-white pb-[clamp(60px,8.33vw,120px)]">
      {/* Desktop: one four-row grid shared with the list (subgrid), so the photo starts on the second value's rule
          and ends on the closing rule whatever the copy length. */}
      <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,1fr)] lg:grid-rows-[repeat(4,auto)] lg:gap-x-[clamp(48px,7.6vw,109px)] lg:gap-y-0">
        <RevealGroup className="lg:col-start-1 lg:row-start-1 lg:pb-[clamp(28px,2.8vw,40px)]">
          <LeadHeading id="values-heading" accent={content.accent} title={content.title} />
          <Para variant="inherit" reveal="copy" className="mt-6 max-w-[300px] text-[13px]/5 font-light text-muted">
            {content.description}
          </Para>
        </RevealGroup>
        <div className="-mt-4 max-w-[440px] lg:col-start-1 lg:row-span-3 lg:row-start-2 lg:relative lg:mt-0 lg:max-w-none">
          <RevealPhoto photo={content.photo} sizes="(min-width: 1440px) 400px, (min-width: 1024px) 28vw, 440px" className="aspect-[560/722] lg:absolute lg:inset-x-0 lg:top-[clamp(16px,1.7vw,24px)] lg:bottom-0 lg:aspect-auto" />
        </div>

        <ul role="list" className="lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:grid lg:grid-rows-subgrid">
          {content.values.map((value, index) => (
            <li key={value.title} className="relative pt-[clamp(24px,2.2vw,32px)] pb-[clamp(28px,2.8vw,40px)]">
              {/* Each rule draws across from the left as the row comes in. */}
              <span data-rise-reveal="line" aria-hidden="true" className={`${rule} top-0`} />
              <RevealGroup>
                <h3 data-text-reveal="heading" className="text-[clamp(24px,2.5vw,36px)]/[1.25] font-medium tracking-[-0.02em] text-balance text-ink">
                  <RevealWords>{value.title}</RevealWords>
                </h3>
                <p data-text-reveal="copy" className="mt-4 max-w-[545px] text-[clamp(16px,1.25vw,18px)]/[1.3] font-light tracking-[0.02em] text-muted">{value.description}</p>
              </RevealGroup>
              {index === last && <span data-rise-reveal="line" aria-hidden="true" className={`${rule} bottom-0`} />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
