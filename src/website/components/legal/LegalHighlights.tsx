import { LegalIcon } from "@/website/components/legal/LegalIcon";
import type { LegalHighlights as LegalHighlightsContent } from "@/website/types/legal";

/** "Key terms at a glance": the few numbers and rules a reader most needs, before the full text. */
export function LegalHighlights({ content }: { content: LegalHighlightsContent }) {
  return (
    <section aria-labelledby="legal-highlights-label" className="bg-white pt-[clamp(48px,6vw,88px)]">
      <div className="site-container">
        <h2 id="legal-highlights-label" data-rise-reveal className="text-[12px]/4 tracking-[0.5px] text-brand-red-text uppercase">
          {content.label}
        </h2>
        <ul role="list" className="mt-[clamp(18px,2vw,30px)] grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {content.items.map((item) => (
            <li key={item.value} data-rise-reveal className="rounded-[var(--figma-radius-20)] bg-page p-[clamp(22px,2vw,32px)]">
              <LegalIcon name={item.icon} className="size-7 text-brand-red" />
              <p className="mt-[clamp(16px,1.8vw,26px)] text-[clamp(24px,2.1vw,34px)]/[1.15] font-normal tracking-[-0.02em] text-ink">{item.value}</p>
              <p className="mt-[clamp(10px,1.2vw,16px)] text-[15px]/[1.6] font-light text-muted">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
