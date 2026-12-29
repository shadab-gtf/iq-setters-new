import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import LeadHeading from "@/website/components/common/typography/LeadHeading";
import { LegalIcon } from "@/website/components/legal/LegalIcon";
import type { RelatedPoliciesContent } from "@/website/types/legal";

const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Links to the site's other policies as three cards; each whole card is the link. */
export function RelatedPolicies({ content }: { content: RelatedPoliciesContent }) {
  return (
    <section aria-labelledby="related-policies-heading" className="bg-white py-[clamp(48px,6vw,96px)]">
      <div className="site-container">
        <RevealGroup>
          <LeadHeading id="related-policies-heading" accent={content.accent} title={content.title} />
        </RevealGroup>
        <ul role="list" className="mt-[clamp(28px,3vw,48px)] grid gap-4 md:grid-cols-3 lg:gap-5">
          {content.items.map((item) => {
            const external = isExternal(item.href);
            return (
              <li
                key={item.title}
                data-rise-reveal
                className="group/policy relative flex flex-col rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) bg-white p-[clamp(22px,2.3vw,36px)] transition-[border-color,box-shadow,translate] duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy hover:-translate-y-0.5 hover:border-brand-red hover:shadow-[0_18px_40px_-28px_rgb(0_0_0/0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-[clamp(48px,3.4vw,56px)] place-items-center rounded-[var(--figma-radius-10)] bg-red-tint text-brand-red">
                    <LegalIcon name={item.icon} className="size-6" />
                  </span>
                  <LegalIcon
                    name="arrow-up-right"
                    className="size-5 text-ink transition-[color,translate] duration-300 group-hover/policy:translate-x-0.5 group-hover/policy:-translate-y-0.5 group-hover/policy:text-brand-red motion-reduce:transition-none"
                  />
                </div>
                <h3 className="mt-[clamp(20px,2vw,28px)] text-[clamp(18px,1.4vw,20px)]/[1.4] font-normal tracking-[0.01em] text-ink">
                  <a
                    href={item.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="outline-none after:absolute after:inset-0 after:rounded-[inherit] after:content-['']"
                  >
                    {item.title}
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </h3>
                <p className="mt-3 text-[15px]/6 font-light text-muted">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
