import { PricingIcon } from "@/website/components/pricing/PricingIcon";
import type { GstContent } from "@/website/types/pricing";

export default function GstSection({ content }: { content: GstContent }) {
  return (
    <section id="gst" aria-labelledby="gst-heading" className="bg-white pb-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <div
          data-rise-reveal
          className="grid gap-8 rounded-[var(--figma-radius-20)] bg-page p-[clamp(24px,3vw,48px)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
            <span className="grid size-16 shrink-0 place-items-center rounded-[var(--figma-radius-16)] bg-white text-brand-red">
              <PricingIcon name="receipt" className="size-8" />
            </span>
            <div>
              <h2 id="gst-heading" className="text-[clamp(18px,1.6vw,22px)]/[1.35] font-normal tracking-[0.2px] text-ink">{content.title}</h2>
              <p className="mt-3 max-w-[560px] text-sm/[22px] font-light text-muted">{content.description}</p>
            </div>
          </div>
          {/* Two columns on every width; a rule separates the figures, and the panel copy on large screens. */}
          <dl className="grid grid-cols-2 border-t border-(--figma-stat-border) pt-6 lg:border-t-0 lg:pt-0">
            {content.comparison.map((item) => (
              <div
                key={item.label}
                className="border-l border-(--figma-stat-border) px-[clamp(16px,2.2vw,32px)] first:border-l-0 first:pl-0 lg:first:border-l lg:first:pl-[clamp(16px,2.2vw,32px)]"
              >
                <dt className="text-xs/[18px] text-muted">{item.label}</dt>
                <dd
                  className={`mt-2 text-[clamp(28px,2.8vw,40px)]/none font-medium tracking-[-0.03em] tabular-nums ${item.highlight ? "text-brand-red" : "text-ink"}`}
                >
                  {item.amount}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
