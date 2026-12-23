import { SiteImage } from "@/website/components/common/SiteImage";
import type { CSSProperties } from "react";

import { JourneyStageList } from "@/website/components/lead-journey/JourneyStageList";
import { Card } from "@/website/components/common/Card";
import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import { RevealText } from "@/website/components/common/motion/RevealText";
import { RevealWords } from "@/website/components/common/motion/RevealWords";
import OverviewHeader from "@/website/components/common/typography/OverviewHeader";
import SubHeading from "@/website/components/common/typography/SubHeading";
import Heading from "@/website/components/common/typography/Heading";
import Para from "@/website/components/common/typography/Para";
import type { JourneyContent } from "@/website/types/journey";

const artwork = {
  guides: "/design/8027aac7c25999b5.svg",
  marker: "/design/d3ab833905c39f80.svg",
  poster: "/design/iq-emblem-poster.webp",
  video: "/design/iq-emblem.mp4",
};

const stageGlass = [
  "isolate shadow-[0_1px_20px_0_color-mix(in_srgb,var(--figma-black)_10%,transparent)]",
  "journey-desktop:backdrop-blur-[2px]",
  "before:pointer-events-none before:absolute before:inset-0 before:-z-20 before:rounded-[inherit] before:opacity-25",
  "before:bg-[linear-gradient(135deg,color-mix(in_srgb,var(--figma-journey-gradient-start)_40%,transparent),color-mix(in_srgb,var(--figma-journey-gradient-end)_40%,transparent))]",
  "group-aria-[current=step]/journey-stage:before:opacity-100 motion-safe:before:transition-opacity motion-safe:before:duration-500 motion-safe:before:ease-disclosure",
  "after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit]",
  "after:bg-[linear-gradient(135deg,color-mix(in_srgb,var(--figma-black)_3%,transparent),transparent_55%,color-mix(in_srgb,var(--figma-white)_48%,transparent))]",
  "after:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--figma-white)_70%,transparent)]",
].join(" ");

type StagePosition = CSSProperties & {
  "--entry": string;
  "--card-top": string;
  "--connector-gap"?: string;
  "--connector-offset"?: string;
};

const stagePositions: readonly StagePosition[] = [
  { "--entry": "0px", "--card-top": "97px" },
  {
    "--entry": "177px",
    "--card-top": "242px",
    "--connector-gap": "73px",
    "--connector-offset": "4px",
  },
  {
    "--entry": "415px",
    "--card-top": "376px",
    "--connector-gap": "72px",
    "--connector-offset": "6px",
  },
  {
    "--entry": "730px",
    "--card-top": "493px",
    "--connector-gap": "70px",
    "--connector-offset": "7px",
  },
  {
    "--entry": "1020px",
    "--card-top": "620px",
    "--connector-gap": "75px",
    "--connector-offset": "4px",
  },
];

export default function LeadJourneySection({ content }: { content: JourneyContent }) {
  const { accent, title, description, stages, closingEyebrow, closingTitle } =
    content;

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="overflow-clip bg-blush pt-[clamp(64px,7vw,100px)] pb-14 journey-desktop:pt-0"
    >
      <div className="site-container pb-14 journey-desktop:h-[304px] journey-desktop:-translate-x-4 journey-desktop:pt-[100px] journey-desktop:pb-7">
        <OverviewHeader
          id="journey-title"
          accent={accent}
          title={title}
          description={description}
        />
      </div>

      <div className="relative isolate mx-auto max-w-[1440px] [--journey-marker-inset:41px] journey-desktop:min-h-[1851px] journey-desktop:[--journey-start:6.32%] journey-desktop:[--journey-end:7.22%] journey-desktop:[--journey-gap:1rem]">
        {/* The artwork has fourteen guide intervals and half a pixel of padding on each side. */}
        <div
          className="pointer-events-none absolute start-[calc(var(--journey-start)+var(--journey-marker-inset)-0.5px)] top-[19px] bottom-0 z-0 hidden w-[calc((100%_-_var(--journey-start)_-_var(--journey-end)_+_var(--journey-gap))_*_14_/_15_+_1px)] journey-desktop:block"
          aria-hidden="true"
        >
          <SiteImage
            className="sticky top-0 block h-auto w-full [--scroll-parallax-distance:20px]"
            src={artwork.guides}
            alt=""
            width={1178}
            height={830}
            data-scroll-parallax
          />
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 end-[4.44%] hidden w-[min(18.89%,272px)] journey-desktop:block"
          aria-hidden="true"
        >
          <div className="sticky top-0 h-[812px] pt-[139px]">
            <div className="relative mx-auto size-32 opacity-10 mix-blend-darken">
              <SiteImage src={artwork.poster} alt="" width={128} height={128} />
              <video
                className="absolute inset-0 not-data-playing:opacity-0 motion-safe:transition-opacity motion-safe:duration-200 motion-reduce:hidden"
                aria-hidden="true"
                width={128}
                height={128}
                muted
                playsInline
                preload="none"
                data-journey-emblem
                data-src={artwork.video}
              />
            </div>
          </div>
        </div>

        <JourneyStageList className="mx-auto grid list-none gap-6 px-[clamp(20px,6.32%,91px)] min-[43rem]:grid-cols-2 journey-desktop:relative journey-desktop:z-1 journey-desktop:h-[1851px] journey-desktop:grid-cols-5 journey-desktop:gap-(--journey-gap) journey-desktop:ps-(--journey-start) journey-desktop:pe-(--journey-end)">
          {stages.map((stage, index) => (
            <li
              key={stage.title}
              className="group/journey-stage min-w-0 journey-desktop:pt-(--entry)"
              style={stagePositions[index]}
              aria-current={index === 0 ? "step" : undefined}
            >
              <div className="journey-desktop:sticky journey-desktop:top-0 journey-desktop:h-[812px] journey-desktop:pt-(--card-top)">
                <Card
                  as="article"
                  className={`${stageGlass} relative grid min-h-[129px] content-start gap-2.5 px-6 py-[22px]
                    journey-desktop:gap-0 journey-desktop:px-[clamp(16px,1.67vw,24px)] journey-desktop:pb-[18px]`}
                  data-journey-stage
                  data-text-reveal-group
                >
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute start-(--connector-offset) top-[calc(-1*var(--connector-gap))] hidden aspect-[62.8743/55.5] w-[63px] bg-contain bg-no-repeat journey-desktop:block journey-desktop:bg-[url(/design/f176fb2912f6f9b3.svg)]"
                    />
                  )}
                  <SiteImage
                    className="absolute start-(--journey-marker-inset) -top-[7px] -translate-x-1/2"
                    src={artwork.marker}
                    width={14}
                    height={14}
                    alt=""
                  />
                  <SubHeading className="leading-none text-journey-crimson" reveal="eyebrow">
                    <RevealWords>{`Stage ${index + 1}`}</RevealWords>
                  </SubHeading>
                  <Heading
                    as="h3"
                    size="inherit"
                    reveal="heading"
                    className="text-base/[1.2] font-medium tracking-[0.3px] text-(color:--figma-black) journey-desktop:mt-3"
                  >
                    <RevealWords>{stage.title}</RevealWords>
                  </Heading>
                  <Para className="journey-desktop:mt-3 journey-desktop:text-xs/[1.35]">
                    {stage.description}
                  </Para>
                </Card>
              </div>
            </li>
          ))}
        </JourneyStageList>

        <RevealGroup className="mx-[clamp(20px,8.89%,128px)] mt-[52px] journey-desktop:absolute journey-desktop:start-[8.89%] journey-desktop:top-[1655px] journey-desktop:z-1 journey-desktop:m-0 journey-desktop:bg-blush">
          <SubHeading className="text-[1.1875rem]/[1.2]! font-bold! text-brand-red" reveal="eyebrow">
            <RevealWords>{closingEyebrow}</RevealWords>
          </SubHeading>
          <Heading
            as="h3"
            size="inherit"
            className="mt-5 text-[clamp(27px,3.5vw,36px)] leading-tight font-medium tracking-[-1px] text-ink journey-desktop:mt-[22px]"
          >
            <RevealText className="block" kind="heading">{closingTitle[0]}</RevealText>{" "}
            <RevealText className="block" kind="heading">{closingTitle[1]}</RevealText>
          </Heading>
        </RevealGroup>
      </div>
    </section>
  );
}
