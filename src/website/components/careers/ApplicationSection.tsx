import { ApplicationForm } from "@/website/components/careers/ApplicationForm";
import { CareersIcon } from "@/website/components/careers/CareersIcon";
import { APPLICATION_SECTION_ID } from "@/website/components/careers/RoleSelection";
import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import LeadHeading from "@/website/components/common/typography/LeadHeading";
import Para from "@/website/components/common/typography/Para";
import type { ApplicationContent, OpenRole } from "@/website/types/careers";

export default function ApplicationSection({ content, roles }: { content: ApplicationContent; roles: readonly OpenRole[] }) {
  const tel = `tel:${content.contact.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section id={APPLICATION_SECTION_ID} aria-labelledby="application-heading" className="scroll-mt-6 bg-white pb-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <div
          data-rise-reveal
          className="grid gap-8 rounded-[clamp(20px,2vw,28px)] bg-blush p-[clamp(12px,4vw,60px)] lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:gap-[clamp(40px,4.4vw,64px)]"
        >
          <div className="px-[clamp(8px,2vw,0px)] pt-[clamp(16px,3vw,0px)] lg:p-0">
            <RevealGroup>
              <LeadHeading id="application-heading" accent={content.accent} title={content.title} className="text-[clamp(30px,2.9vw,40px)]/[1.25]" />
              <Para variant="inherit" reveal="copy" className="mt-8 max-w-[420px] text-[clamp(16px,1.35vw,19px)]/[1.3] font-light tracking-[0.02em] text-muted">
                {content.description}
              </Para>
            </RevealGroup>
            <a href={tel} className="group/call mt-[clamp(28px,3vw,44px)] inline-flex items-center gap-4 rounded-[var(--figma-radius-10)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
              <span className="grid size-12 shrink-0 place-items-center rounded-[var(--figma-radius-10)] bg-white text-brand-red transition-transform duration-300 group-hover/call:-rotate-12 motion-reduce:transition-none">
                <CareersIcon name="phone" className="size-5" strokeWidth={1.6} />
              </span>
              <span>
                <span className="block text-[12px]/5 font-light text-muted">{content.contact.label}</span>
                <span className="block text-[18px]/6 font-normal text-ink">{content.contact.phone}</span>
              </span>
            </a>
          </div>

          <div className="rounded-[var(--figma-radius-20)] bg-white p-[clamp(20px,3.2vw,44px)]">
            <ApplicationForm content={content} roles={roles} />
          </div>
        </div>
      </div>
    </section>
  );
}
