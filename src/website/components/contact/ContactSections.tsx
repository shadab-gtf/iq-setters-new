import { ContactForm } from "@/website/components/contact/ContactForm";
import { ContactIcon } from "@/website/components/contact/ContactIcon";
import { OfficeFinder } from "@/website/components/contact/OfficeFinder";
import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import LeadHeading from "@/website/components/common/typography/LeadHeading";
import Para from "@/website/components/common/typography/Para";
import type { ContactChannelsContent, ContactMessageContent, ContactOfficesContent, SectionIntro } from "@/website/types/contact";

const card =
  "rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) p-[clamp(22px,2.3vw,32px)] transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-brand-red hover:shadow-[0_18px_40px_-28px_rgb(0_0_0/0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const iconTile = "grid size-12 place-items-center rounded-[var(--figma-radius-10)] bg-red-tint text-brand-red";
const cardTitle = "mt-5 text-[clamp(24px,2.2vw,32px)]/[1.2] font-normal tracking-[-0.01em] text-ink";
const actionLink =
  "group/action mt-auto inline-flex items-center gap-2 self-start rounded-sm pt-6 text-[12px]/5 tracking-[1px] text-brand-red-text uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy";

/** Red-accent heading on the left, a short line on the right, bottoms aligned on wide screens. */
function SectionHeader({ id, content }: { id: string; content: SectionIntro }) {
  return (
    <RevealGroup className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <LeadHeading id={id} accent={content.accent} title={content.title} className="shrink-0" />
      <Para variant="inherit" reveal="copy" className="max-w-[500px] text-[clamp(16px,1.25vw,18px)]/[1.35] font-light tracking-[0.02em] text-muted lg:pb-2">
        {content.description}
      </Para>
    </RevealGroup>
  );
}

export function ContactChannelsSection({ content }: { content: ContactChannelsContent }) {
  return (
    <section aria-labelledby="channels-heading" className="bg-white py-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <SectionHeader id="channels-heading" content={content} />
        <ul role="list" className="mt-[clamp(28px,3vw,44px)] grid gap-4 md:grid-cols-3 lg:gap-5">
          {content.items.map((item) => (
            <li key={item.title} data-rise-reveal className={`${card} flex flex-col bg-white`}>
              <span className={iconTile}>
                <ContactIcon name={item.icon} className="size-5" />
              </span>
              <h3 className={cardTitle}>{item.title}</h3>
              {item.description && <p className="mt-3 text-[14px]/5 font-light text-muted">{item.description}</p>}
              <dl className="mt-4 space-y-1.5 text-[15px]/6">
                {item.lines.map((line, index) => (
                  <div key={index} className="flex flex-wrap gap-x-2">
                    {line.label && <dt className="font-light text-muted">{line.label}</dt>}
                    <dd className="flex flex-wrap gap-x-1">
                      {line.links.map((link, linkIndex) => (
                        <span key={link.href}>
                          <a href={link.href} className="rounded-sm text-ink underline-offset-4 hover:text-brand-red-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                            {link.label}
                          </a>
                          {linkIndex < line.links.length - 1 && <span className="text-muted">,</span>}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
              <a href={item.action.href} className={actionLink}>
                {item.action.label}
                <ContactIcon name="arrow" className="size-4 transition-transform duration-300 group-hover/action:translate-x-1 motion-reduce:transition-none" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactMessageSection({ content }: { content: ContactMessageContent }) {
  return (
    <section id="message" aria-labelledby="message-heading" className="scroll-mt-28! bg-white pb-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <div
          data-rise-reveal
          className="grid gap-8 rounded-[clamp(20px,2vw,28px)] bg-blush p-[clamp(12px,4vw,60px)] lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:gap-[clamp(40px,4.4vw,64px)]"
        >
          <div className="px-[clamp(8px,2vw,0px)] pt-[clamp(16px,3vw,0px)] lg:p-0">
            <RevealGroup>
              <LeadHeading id="message-heading" accent={content.accent} title={content.title} className="text-[clamp(30px,2.9vw,40px)]/[1.25]" />
              <Para variant="inherit" reveal="copy" className="mt-8 max-w-[420px] text-[clamp(16px,1.35vw,19px)]/[1.3] font-light tracking-[0.02em] text-muted">
                {content.description}
              </Para>
            </RevealGroup>
            <ul role="list" className="mt-6 space-y-3 text-[15px]/6 text-ink">
              {content.points.map((point) => (
                <li key={point} data-rise-reveal className="flex items-center gap-3">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand-red" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--figma-radius-20)] bg-white p-[clamp(20px,3.2vw,44px)]">
            <ContactForm content={content} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactOfficesSection({ content }: { content: ContactOfficesContent }) {
  return (
    <section aria-labelledby="offices-heading" className="bg-white pb-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <SectionHeader id="offices-heading" content={content} />
        <OfficeFinder offices={content.items} directionsLabel={content.directionsLabel} />
      </div>
    </section>
  );
}
