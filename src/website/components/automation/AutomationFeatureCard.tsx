import { Android, CalendarTick, Call, User } from "iconsax-react";

import { Card } from "@/website/components/common/Card";
import { CometHover } from "@/website/components/common/CometHover";
import { RevealText } from "@/website/components/common/motion/RevealText";
import { RevealWords } from "@/website/components/common/motion/RevealWords";
import SubHeading from "@/website/components/common/typography/SubHeading";
import Heading from "@/website/components/common/typography/Heading";
import type { AutomationFeature } from "@/website/types/automation";

const icons = { automation: Android, calendar: CalendarTick, call: Call, admin: User };

const surfaces = {
  warm: "from-(--figma-automation-warm-start) via-(--figma-automation-blush-end) to-(--figma-automation-warm-end)",
  blush: "from-(--figma-automation-blush-start) to-(--figma-automation-blush-end)",
};

const restingTilt = "md:[transform:translate3d(0,0,0)_rotateX(16.816deg)_rotateY(23.043deg)_rotateZ(-7.548deg)]";
const cardShadow = "shadow-[0_4px_10px_color-mix(in_srgb,var(--figma-button)_10%,transparent)] desktop:motion-safe:shadow-none desktop:motion-safe:drop-shadow-[0_4px_5px_color-mix(in_srgb,var(--figma-button)_10%,transparent)]";
const liftShadow = [
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:opacity-0",
  "before:shadow-[0_15px_26px_-9px_color-mix(in_srgb,var(--figma-button)_26%,transparent)]",
  "md:motion-safe:pointer-fine:before:transition-opacity md:motion-safe:pointer-fine:before:duration-240 md:motion-safe:pointer-fine:before:ease-disclosure",
  "md:motion-safe:pointer-fine:group-hover/automation-card:before:opacity-100",
].join(" ");

export function AutomationFeatureCard({ feature }: { feature: AutomationFeature }) {
  const Icon = icons[feature.icon];

  return (
    <Card
      as="article"
      data-text-reveal-group="split-blur"
      className={`relative flex h-full flex-col items-start border border-white/65 bg-linear-to-br px-[clamp(11px,1.65vw,24px)] pt-[clamp(11px,1.4vw,20px)] pb-[clamp(12px,1.7vw,25px)] wrap-anywhere [--card-radius:var(--figma-radius-10)] md:h-auto md:min-h-[69.47cqw] md:[--card-radius:var(--figma-radius-16)] ${restingTilt} ${cardShadow} ${liftShadow} ${surfaces[feature.surface]}`}
    >
      <span className="grid size-[clamp(27px,2.55vw,37px)] shrink-0 place-items-center rounded-full bg-brand-action text-white" aria-hidden="true">
        <Icon size={18} color="currentColor" variant="Bold" className="size-[clamp(14px,1.25vw,18px)]" focusable="false" />
      </span>
      <SubHeading variant="inherit" className="mt-[clamp(5px,1.05vw,15px)] text-[clamp(11px,1.05vw,15px)] leading-tight font-normal text-automation-label" reveal="eyebrow">
        <RevealWords>{feature.label}</RevealWords>
      </SubHeading>
      <Heading as="h3" size="inherit" className="mt-[clamp(8px,1.45vw,21px)] text-[clamp(13px,1.45vw,21px)] leading-[1.27] font-medium tracking-[-.025em] text-ink">
        <RevealText className="block" kind="heading">{feature.title[0]}</RevealText>{" "}
        <RevealText className="block" kind="heading">{feature.title[1]}</RevealText>
      </Heading>
      <CometHover />
    </Card>
  );
}
