import { SiteImage } from "@/website/components/common/SiteImage";

import { AutomationFeatureCard } from "@/website/components/automation/AutomationFeatureCard";
import OverviewHeader from "@/website/components/common/typography/OverviewHeader";
import type { AutomationContent } from "@/website/types/automation";
import motion from "./AutomationMotion.module.css";

const featurePositions = [
  "md:col-start-1 md:row-start-1 md:mt-[9px] md:mb-6 md:ms-[26.66%]",
  "md:col-start-1 md:row-start-2 md:ms-[17.62%]",
  "md:col-start-2 md:row-start-1 md:mb-6 md:ms-[33.04%]",
  "md:col-start-2 md:row-start-2 md:mt-[6px] md:ms-[48.2%]",
] as const;

/** `compactTop` trims the space above the heading, for pages where the section follows another on the same background. */
export default function AutomationSection({ content, compactTop = false }: { content: AutomationContent; compactTop?: boolean }) {
  const top = compactTop ? "pt-8 md:pt-10 desktop:pt-10" : "pt-[72px] md:pt-24 desktop:pt-[130px]";
  return (
    <section id="iqlms" className="overflow-clip" aria-labelledby="automation-title">
      <div className={`relative isolate mx-auto max-w-[1440px] ${top} pb-16 md:grid md:min-h-[calc(330px+50vw)] md:grid-rows-[minmax(234px,max-content)_1fr] md:pb-0 desktop:min-h-[calc(420px+50vw)] desktop:grid-rows-[minmax(290px,max-content)_1fr] wide:min-h-[1134px]`}>
        <SiteImage src="/design/1ad23264d26fde6b.svg" className="pointer-events-none absolute top-0 left-1/2 -z-10 h-auto w-[1440px] max-w-none -translate-x-1/2 [--scroll-parallax-distance:18px]" width={1440} height={828} alt="" unoptimized data-scroll-parallax />
        <SiteImage src="/design/5c521bb962aa320f.svg" className="pointer-events-none absolute top-[670px] left-[calc(50%-19px)] -z-10 h-auto w-[1562px] max-w-none -translate-1/2 max-md:top-[58%] max-md:w-[1150px] [--scroll-parallax-distance:26px]" width={1562} height={1429} alt="" unoptimized data-scroll-parallax />
        <OverviewHeader
          id="automation-title"
          accent={content.accent}
          title={content.title}
          description={content.description}
          className="site-container md:self-start md:pb-8"
        />
        <div className={`relative mt-8 min-w-0 md:mt-0 ${motion.showcase}`} data-automation-showcase>
          <div className={`relative z-10 mx-auto aspect-[544/700] w-[min(74%,350px)] md:pointer-events-none md:absolute md:top-0 md:left-[45.14%] md:w-[37.78%] md:max-w-[544px] md:-translate-x-1/2 ${motion.phone}`} data-automation-phone>
            <SiteImage
              src={content.phone}
              alt="iQLMS mobile dashboard displaying leads, tasks, and daily call summaries"
              sizes="(min-width: 1440px) 544px, (min-width: 768px) 38vw, 73vw"
              className="size-full object-contain [mask-image:linear-gradient(var(--figma-black)_92%,transparent)]"
            />
          </div>
          <ul className="site-container mt-3 grid max-w-[540px] grid-cols-2 gap-3 md:mt-0 md:w-full md:max-w-none md:grid-rows-[minmax(calc(min(372px,26vw)-46px),auto)_auto] md:gap-0 md:pt-[46px] md:pb-7" role="list">
            {content.features.map((feature, index) => (
              <li key={feature.icon} className={`group/automation-card min-w-0 md:@container md:w-[40.28%] md:max-w-[290px] md:self-start md:perspective-[2637px] ${featurePositions[index] ?? ""} ${motion.card}`} data-automation-card>
                <AutomationFeatureCard feature={feature} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
