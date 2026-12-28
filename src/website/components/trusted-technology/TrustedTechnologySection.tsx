import { SiteImage } from "@/website/components/common/SiteImage";
import type { TechnologyContent, TechnologyStat } from "@/website/types/technology";
import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import { Card } from "@/website/components/common/Card";
import OverviewHeader from "@/website/components/common/typography/OverviewHeader";

interface TrustedTechnologyProps {
  content: TechnologyContent;
  /** Section id, used for anchor links. */
  id?: string;
  /**
   * Section background. `--stat-fade` must match it: the artwork cards fade into that colour.
   * Set `--stat-label` to colour the stat labels (they inherit the ink colour by default).
   */
  className?: string;
}

function StatCard({ artwork, description, label, value }: TechnologyStat) {
  const card = (
    <Card
      as={artwork ? "div" : "li"}
      data-clip-reveal={artwork ? true : undefined}
      className={`relative grid min-w-0 overflow-clip border [--card-radius:var(--figma-radius-20)] shadow-[0_1px_20px_var(--figma-shadow-05)] ${
        artwork
          ? "min-h-[calc(var(--stat-art-height)+4rem)] content-end border-(--figma-stat-art-border) bg-(--stat-fade) p-6 lg:pb-[27px]"
          : "min-h-40 content-start border-(--figma-stat-border) bg-(--figma-stat-surface) p-[clamp(20px,2.15vw,31px)] lg:min-h-[215px] lg:self-end lg:pt-[30px] lg:last:mb-24 lg:last:self-start"
      }`}
    >
      {artwork && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-(--stat-art-height) overflow-clip after:absolute after:inset-0 after:[background:linear-gradient(transparent_76%,var(--stat-fade)),linear-gradient(transparent_65%,var(--stat-fade))]"
        >
          <SiteImage
            {...artwork}
            alt=""
            sizes="(max-width: 559px) calc(100vw - 40px), (max-width: 1023px) 45vw, 300px"
            className="block h-auto w-full origin-top lg:[li:nth-child(3)_&]:scale-y-[0.893]"
          />
        </div>
      )}
      <dl className="relative grid justify-items-start gap-1.5 text-ink">
        <dt className={`text-(--stat-label,inherit) ${artwork ? "text-sm/5.5 [font-weight:var(--figma-weight-light)]" : "text-base/5.5 [font-weight:var(--figma-weight-regular)]"}`}>
          {label}
        </dt>
        <dd className="-order-1 text-[32px]/[1.15] [font-weight:var(--figma-weight-medium)]">{value}</dd>
        {description && (
          <dd className="mt-[clamp(14px,2.3vw,33px)] max-w-[210px] text-xs/4.5 text-muted [font-weight:var(--figma-weight-regular)] lg:mt-[27px]">
            {description}
          </dd>
        )}
      </dl>
    </Card>
  );

  return artwork ? <li className="grid min-w-0">{card}</li> : card;
}

export default function TrustedTechnologySection({
  content,
  id = "technology",
  className = "bg-blush [--stat-fade:var(--figma-blush)]",
}: TrustedTechnologyProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${className} pt-[clamp(60px,6.95vw,100px)] pb-[clamp(60px,5.35vw,77px)] [--stat-art-height:224px] lg:[--stat-art-height:272px]`}
    >
      <div className="site-container" data-technology-body>
        <OverviewHeader
          id={headingId}
          accent={content.accent}
          title={content.title}
          description={content.description}
          variant="compact"
          className="max-[560px]:[&_h2]:text-[clamp(25px,7vw,30px)]!"
        />
        <div className="relative mx-auto mt-[clamp(44px,5.3vw,76px)] max-w-[1275px]">
          <ul className="grid gap-[clamp(14px,1.74vw,25px)] min-[560px]:grid-cols-2 lg:min-h-[380px] lg:grid-cols-4">
            {content.stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
          </ul>
          {content.action && (
            <div className="relative z-1 mt-6 flex justify-end lg:absolute lg:right-0 lg:bottom-0 lg:mt-0">
              <ButtonLink href={content.action.href}>
                {content.action.label}
              </ButtonLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
