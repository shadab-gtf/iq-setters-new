import { LegalBlocks } from "@/website/components/legal/LegalBlocks";
import { LegalContents } from "@/website/components/legal/LegalContents";
import { LegalIcon } from "@/website/components/legal/LegalIcon";
import type { LegalDocumentContent } from "@/website/types/legal";

const number = (index: number) => String(index + 1).padStart(2, "0");
const isExternal = (href: string) => /^https?:\/\//.test(href);

const headingStyles = {
  compact: "text-[clamp(18px,1.4vw,20px)]/[1.4] font-normal tracking-[0.01em]",
  display: "text-[clamp(28px,3vw,44px)]/[1.15] font-normal tracking-[-0.02em]",
} as const;
const numberStyles = { compact: "pt-1", display: "pt-[clamp(4px,0.6vw,10px)]" } as const;

/** A legal document: a sticky numbered contents list on the left, the optional intro and numbered sections on the right. */
export function LegalDocument({ content }: { content: LegalDocumentContent }) {
  const { headings } = content;

  return (
    <section aria-label={content.label} className="bg-white py-[clamp(48px,6vw,88px)]">
      <div className="site-container grid gap-y-[clamp(40px,5vw,64px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-[clamp(40px,4vw,64px)]">
        <LegalContents label={content.contentsLabel} entries={content.sections} />

        <div className="min-w-0 max-w-[1000px]">
          {content.intro && (
            <p data-rise-reveal className="pb-[clamp(32px,3.5vw,52px)] text-[clamp(16px,1.25vw,18px)]/[1.7] font-medium tracking-[0.01em] text-ink">
              {content.intro}
            </p>
          )}

          <ol role="list" className={content.intro ? "border-t border-(--figma-stat-border)" : undefined}>
            {content.sections.map((section, index) => (
              <li
                key={section.id}
                id={section.id}
                tabIndex={-1}
                data-rise-reveal
                aria-labelledby={`${section.id}-heading`}
                className={`grid scroll-mt-28! grid-cols-[clamp(36px,3.4vw,60px)_minmax(0,1fr)] border-b border-(--figma-stat-border) py-[clamp(32px,3.4vw,52px)] outline-none last:border-b-0 ${content.intro ? "" : "first:pt-0"}`}
              >
                <span aria-hidden="true" className={`${numberStyles[headings]} text-[13px]/5 tabular-nums text-brand-red-text`}>
                  {number(index)}
                </span>
                <div className="min-w-0">
                  <h2 id={`${section.id}-heading`} className={`${headingStyles[headings]} text-ink`}>
                    {section.title}
                  </h2>
                  <LegalBlocks blocks={section.blocks} />
                  {section.link && (
                    <a
                      href={section.link.href}
                      {...(isExternal(section.link.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group/link mt-4 inline-flex items-center gap-2 rounded-sm text-[13px]/5 tracking-[0.5px] text-brand-red-text uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                    >
                      {section.link.label}
                      <LegalIcon name="arrow" className="size-4 transition-transform duration-300 group-hover/link:translate-x-1 motion-reduce:transition-none" />
                      {isExternal(section.link.href) && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
