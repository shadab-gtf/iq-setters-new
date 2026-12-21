import { SiteImage } from "@/components/ui/site-image";
import { RevealWords } from "@/components/ui/reveal-words";
import { Heading, Paragraph } from "@/components/ui/typography";
import type { FooterEntry, footerContent } from "@/lib/api/lower-content";

interface SiteFooterProps {
  content: typeof footerContent;
}

const footerLinkClassName = "hover:text-(color:--figma-white) hover:underline hover:underline-offset-[0.24em] focus-visible:outline-(--figma-white)";
const inlineListClassName = "flex flex-wrap items-center gap-x-6 gap-y-2";

function FooterList({ entries, className }: { entries: readonly FooterEntry[]; className: string }) {
  return (
    <ul className={className}>
      {entries.map(({ label, href }) => (
        <li key={label}>{href ? <a href={href} className={footerLinkClassName}>{label}</a> : label}</li>
      ))}
    </ul>
  );
}

export function SiteFooter({ content }: SiteFooterProps) {
  return (
    <footer className="bg-(--figma-navy) pt-[clamp(56px,5.7vw,82px)] pb-[clamp(48px,5.5vw,77px)] tracking-[0.035em] text-(color:--figma-footer-text) [font-weight:var(--figma-weight-light)]">
      <div className="site-container">
        <div className="mx-auto grid max-w-[1160px] gap-10 lg:grid-cols-[minmax(240px,0.83fr)_minmax(0,1fr)] lg:gap-x-1 lg:gap-y-0">
          <div className="grid justify-items-start gap-[clamp(30px,3.6vw,52px)]">
            <a href="#top" aria-label="IQ Setters home" className={`block w-[min(192px,100%)] lg:w-[min(240px,100%)] ${footerLinkClassName}`}>
              <SiteImage
                src="/design/iq-setters-logo.png"
                width={589}
                height={110}
                sizes="(min-width: 1024px) 240px, 190px"
                alt="IQ Setters"
                className="h-auto w-full"
              />
            </a>
            <ul className="grid gap-x-4 gap-y-[22px] sm:grid-cols-3 lg:grid-cols-1 lg:gap-y-[26px]" aria-label="Office locations">
              {content.offices.map(({ name, address }) => (
                <li key={name} className="grid grid-cols-[auto_1fr] items-start gap-3 nth-2:[&_address]:max-w-[180px] nth-3:[&_address]:max-w-[166px]">
                  <SiteImage src="/design/d1724e0481455c1b.svg" width={12} height={12} alt="" className="mt-[3px]" />
                  <div>
                    <Paragraph className="leading-[1.3]! text-(color:--figma-footer-text)! [font-weight:var(--figma-weight-regular)]!">{name}</Paragraph>
                    <address className="mt-1.5 max-w-48 text-[11px]/[1.64] not-italic">{address}</address>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <nav className="grid grid-cols-2 gap-x-4 gap-y-7 wrap-anywhere sm:grid-cols-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1.15fr)_auto] lg:gap-x-[clamp(16px,5vw,94px)] lg:pt-[38px]" aria-label="Footer navigation">
            {content.groups.map(({ name, entries }) => (
              <div key={name} className="min-w-0" data-text-reveal-group>
                <Heading as="h2" size="inherit" className="flex items-center gap-2.5 text-xs/[1.25] tracking-[0.0833em] text-(color:--figma-white) uppercase [font-weight:var(--figma-weight-medium)] before:h-[11px] before:w-0.5 before:shrink-0 before:bg-(--figma-red)">
                  <span data-text-reveal="heading"><RevealWords>{name}</RevealWords></span>
                </Heading>
                <FooterList entries={entries} className="mt-[clamp(18px,3vw,40px)] grid gap-3 text-sm/[1.57]" />
              </div>
            ))}
          </nav>
          <Paragraph className="self-end text-xs/4.5! text-(color:--figma-footer-text)!">{content.copyright}</Paragraph>
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-3.5 border-t border-transparent pt-[22px] text-xs/4.5 [border-image:url('/design/0c0f1f081c956861.svg')_1_stretch] lg:mt-3 lg:pt-[38px]">
            <FooterList entries={content.policies} className={inlineListClassName} />
            <FooterList entries={content.social} className={inlineListClassName} />
          </div>
        </div>
      </div>
    </footer>
  );
}
