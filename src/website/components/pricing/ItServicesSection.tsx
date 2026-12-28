import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import { RevealWords } from "@/website/components/common/motion/RevealWords";
import Heading from "@/website/components/common/typography/Heading";
import Para from "@/website/components/common/typography/Para";
import { PricingIcon } from "@/website/components/pricing/PricingIcon";
import type { ItServicesContent } from "@/website/types/pricing";

export default function ItServicesSection({ content }: { content: ItServicesContent }) {
  return (
    <section id="it-services" aria-labelledby="it-services-heading" className="bg-white pb-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <RevealGroup className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,27.5rem)] lg:items-end lg:gap-12">
          <Heading id="it-services-heading" reveal="heading" className="wrap-anywhere">
            <span className="block text-brand-red"><RevealWords>{content.accent}</RevealWords></span>{" "}
            <RevealWords>{content.title}</RevealWords>
          </Heading>
          <Para variant="inherit" reveal="copy" className="max-w-[440px] text-[15px]/6 font-light text-muted">
            {content.description}
          </Para>
        </RevealGroup>

        <ul role="list" className="mt-[clamp(40px,4.4vw,64px)] grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {content.items.map((item, index) => {
            const titleId = `it-service-${index}`;
            return (
              <li key={item.title} data-rise-reveal>
                <article
                  aria-labelledby={titleId}
                  className="flex h-full flex-col rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) bg-white p-[clamp(24px,2vw,28px)] transition-colors duration-200 hover:border-[color-mix(in_srgb,var(--figma-red)_40%,transparent)] motion-reduce:transition-none"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-[var(--figma-radius-10)] bg-red-tint text-brand-red">
                      <PricingIcon name={item.icon} className="size-[22px]" />
                    </span>
                    <h3 id={titleId} className="text-[17px]/6 font-normal tracking-[0.2px] text-ink">{item.title}</h3>
                  </div>
                  <ul role="list" className="mt-6 grid gap-2.5">
                    {item.points.map((point) => (
                      <li key={point} data-rise-item className="flex gap-3 text-[13px]/5 font-light text-muted">
                        <PricingIcon name="check" className="mt-[3px] size-3.5 shrink-0 text-brand-red" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto pt-6">
                    <a
                      href={item.action.href}
                      aria-describedby={titleId}
                      className="group/quote inline-flex min-h-7 items-center gap-2.5 text-[13px]/5 tracking-[1px] text-brand-red-text uppercase"
                    >
                      {item.action.label}
                      <PricingIcon
                        name="arrow"
                        className="size-3.5 transition-transform duration-200 group-hover/quote:translate-x-1 motion-reduce:transition-none"
                      />
                    </a>
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
