import { RolesBoard } from "@/website/components/careers/RolesBoard";
import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import LeadHeading from "@/website/components/common/typography/LeadHeading";
import type { RolesContent } from "@/website/types/careers";

export default function RolesSection({ content }: { content: RolesContent }) {
  return (
    <section id="open-roles" aria-labelledby="roles-heading" className="bg-white pb-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <RolesBoard
          content={content}
          heading={
            <RevealGroup className="shrink-0">
              <LeadHeading id="roles-heading" accent={content.accent} title={content.title} />
            </RevealGroup>
          }
        />
      </div>
    </section>
  );
}
