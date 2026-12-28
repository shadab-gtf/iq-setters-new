import { SiteImage } from "@/website/components/common/SiteImage";
import AboutWave from "@/website/components/about/AboutWave";
import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import OverviewHeader from "@/website/components/common/typography/OverviewHeader";
import Para from "@/website/components/common/typography/Para";
import type { MissionContent } from "@/website/types/about";

export default function MissionSection({ content }: { content: MissionContent }) {
  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="relative isolate overflow-clip bg-blush py-[clamp(60px,6.95vw,100px)]"
    >
      <AboutWave className="top-[63%] -left-[5%] w-[121%] opacity-[0.08]" />
      <div className="site-container">
        <OverviewHeader
          id="mission-heading"
          accent={content.accent}
          title={content.title}
          description={content.description}
          variant="compact"
          className="max-w-[780px]!"
        />
        {/* On desktop the middle value sits lower, as in the design. */}
        <ul className="mx-auto mt-14 grid max-w-[1176px] gap-10 text-center md:grid-cols-3 md:gap-6 lg:mt-[84px]" role="list">
          {content.values.map((value) => (
            <li key={value.title} data-rise-reveal className="grid justify-items-center md:even:mt-[42px]">
              <div className="grid h-[45px] place-items-end">
                <SiteImage src={value.icon.src} alt="" width={value.icon.width} height={value.icon.height} unoptimized />
              </div>
              <h3 className="mt-[22px] text-base/[22px] font-normal tracking-[1.2px] text-ink uppercase">{value.title}</h3>
              <Para variant="inherit" className="mt-8 max-w-[260px] text-xs/[18px] text-muted">
                {value.description}
              </Para>
            </li>
          ))}
        </ul>
        <div data-rise-reveal className="mt-12 flex justify-center lg:mt-[76px]">
          <ButtonLink href={content.action.href}>{content.action.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
