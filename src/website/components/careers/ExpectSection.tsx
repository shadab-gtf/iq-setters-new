import { CareersIcon } from "@/website/components/careers/CareersIcon";
import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import LeadHeading from "@/website/components/common/typography/LeadHeading";
import Para from "@/website/components/common/typography/Para";
import type { ExpectContent } from "@/website/types/careers";

export default function ExpectSection({ content }: { content: ExpectContent }) {
  return (
    <section id="expect" aria-labelledby="expect-heading" className="bg-white py-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <RevealGroup className="grid gap-6 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
          <LeadHeading id="expect-heading" accent={content.accent} title={content.title} />
          <Para variant="inherit" reveal="copy" className="max-w-[600px] text-[clamp(15px,1.2vw,17px)]/[1.45] font-light tracking-[0.01em] text-muted lg:pb-2">
            {content.description}
          </Para>
        </RevealGroup>

        <ul role="list" className="mt-[clamp(48px,6vw,88px)] grid gap-12 md:grid-cols-3 md:gap-[clamp(24px,3vw,48px)]">
          {content.items.map((item) => (
            <li key={item.title} data-rise-reveal className="flex flex-col items-center text-center">
              <span className="grid size-[clamp(64px,5.5vw,80px)] place-items-center rounded-[var(--figma-radius-16)] bg-red-tint text-brand-red">
                <CareersIcon name={item.icon} className="size-[clamp(28px,2.4vw,36px)]" strokeWidth={2} />
              </span>
              <h3 className="mt-[clamp(24px,2.5vw,36px)] text-[clamp(20px,1.7vw,24px)]/[1.25] font-normal tracking-[-0.02em] text-ink">{item.title}</h3>
              <p className="mt-4 max-w-[370px] text-[14px]/6 font-light text-muted">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
