import { Pause, Play } from "iconsax-react";
import { SiteImage } from "@/components/ui/site-image";
import type { CSSProperties } from "react";

import { ButtonLink } from "@/components/ui/button-link";
import { IntegrationConnections } from "@/components/ui/integration-connections";
import { SectionTitle } from "@/components/ui/section-title";
import { Paragraph } from "@/components/ui/typography";
import type { IntegrationsContent } from "@/types/journey";

const diagramSize = { width: 1440, height: 467 };

const platformMarks = {
  ads: { src: "/design/021a7360ec6944f8.png", width: 21, height: 29 },
  facebook: { src: "/design/6f9a563e06084b25.svg", width: 20, height: 20 },
  instagram: { src: "/design/f6687deaa1f774d3.svg", width: 20, height: 20 },
  google: { src: "/design/6f68c362ee40d824.svg", width: 21, height: 21 },
  whatsapp: { src: "/design/b4f88efa0fd1b785.svg", width: 22, height: 22 },
};

const platformTiles = {
  ads: "[--tile-size:41px] [--platform-mark-size:51.22%]",
  facebook: "",
  instagram: "[--tile-color:var(--figma-integration-instagram)]",
  google: "[--tile-size:41px] [--platform-mark-size:51.22%] [--tile-color:var(--figma-integration-google)] [--tile-shadow-color:var(--figma-red)]",
  whatsapp: "[--platform-mark-size:55%] [--tile-color:var(--figma-integration-whatsapp)] [--tile-shadow-color:var(--figma-red)]",
};

const platformNodes = [
  { name: "ads", x: 377.5, y: 177.5 },
  { name: "ads", x: 945.5, y: 232.5 },
  { name: "facebook", x: 285, y: 312 },
  { name: "facebook", x: 1074, y: 282 },
  { name: "instagram", x: 206, y: 81 },
  { name: "instagram", x: 1187, y: 371 },
  { name: "google", x: 165.5, y: 231.5 },
  { name: "google", x: 1146.5, y: 177.5 },
  { name: "whatsapp", x: 462, y: 286 },
  { name: "whatsapp", x: 1235, y: 75 },
] as const;

type PlatformPosition = CSSProperties & {
  "--platform-x": string;
  "--platform-y": string;
};

export function Integrations({ content }: { content: IntegrationsContent }) {
  return (
    <section
      id="integrations"
      aria-labelledby="integrations-title"
      className="relative overflow-clip bg-(--figma-page) pt-[clamp(64px,8.33vw,120px)] pb-[clamp(72px,7.22vw,104px)] min-[75rem]:grid min-[75rem]:min-h-[894px] min-[75rem]:grid-rows-[minmax(165px,max-content)_390px_max-content] min-[75rem]:pt-[120px]"
    >
      <div className="site-container relative z-1 min-[75rem]:-mb-4 min-[75rem]:self-start">
        <SectionTitle
          id="integrations-title"
          className="[&>h2]:text-ink"
          accent={content.accent}
          title={content.title}
          description={content.description}
        />
      </div>

      <div
        className="group/integrations relative mx-auto mt-3 aspect-[1440/467] w-full min-w-0 min-h-[166px] max-w-[1440px] min-[75rem]:mt-0 min-[75rem]:self-start"
        data-integration-diagram
      >
        <input
          id="pause-integration-flow"
          type="checkbox"
          className="peer/flow sr-only hidden group-data-[flow-ready]/integrations:motion-safe:block"
          aria-label="Pause connection animation"
        />
        <label
          htmlFor="pause-integration-flow"
          className="absolute start-[var(--figma-gutter)] -bottom-2 z-2 hidden size-11 cursor-pointer place-items-center rounded-full bg-page/80 text-ink/70 hover:bg-white hover:text-ink group-data-[flow-ready]/integrations:motion-safe:grid peer-focus-visible/flow:outline-2 peer-focus-visible/flow:outline-offset-2 peer-focus-visible/flow:outline-brand-action peer-checked/flow:[&>[data-pause-icon]]:hidden peer-checked/flow:[&>[data-play-icon]]:block"
        >
          <Pause size={18} color="currentColor" aria-hidden="true" data-pause-icon />
          <Play size={18} color="currentColor" aria-hidden="true" data-play-icon className="hidden" />
        </label>
        <div
          className="absolute inset-0 transform-gpu"
          role="img"
          aria-label={`IQ Setters integrations include ${content.platforms.join(", ")}.`}
        >
          <IntegrationConnections />
          <div className="absolute top-1/2 left-1/2 z-1 grid aspect-square w-[clamp(48px,5.76vw,83px)] -translate-1/2 place-items-center
            rounded-[clamp(var(--figma-radius-12),1.39vw,var(--figma-radius-20))] bg-(--figma-integration-hub) inset-ring-1 inset-ring-brand-red/35
            shadow-[4px_4px_50px_var(--hub-shadow),inset_-2px_-2px_20px_var(--hub-shadow),inset_1px_1px_20px_var(--hub-shadow)]
            [--hub-shadow:color-mix(in_srgb,var(--figma-journey-crimson)_30%,transparent)]"
            data-integration-hub
          >
            <SiteImage
              className="relative z-1 h-auto w-[43.37%]"
              src="/design/3be455c0620249ab.png"
              width={36}
              height={36}
              alt=""
            />
            <span
              aria-hidden="true"
              className="integration-hub-rim pointer-events-none absolute inset-0 z-0 overflow-clip rounded-[inherit] p-px motion-reduce:hidden"
            >
              <span
                className="absolute top-1/2 left-1/2 aspect-square w-[150%] -translate-1/2 bg-[conic-gradient(transparent_0deg_266deg,color-mix(in_srgb,var(--figma-red)_15%,transparent)_282deg,var(--figma-red)_338deg,transparent_360deg)] motion-safe:animate-integration-hub-border group-data-[flow-visible]/integrations:[animation-play-state:running] group-has-checked/integrations:[animation-play-state:paused]!"
                data-integration-hub-border
              />
            </span>
          </div>
          {platformNodes.map(({ name, x, y }) => {
            const position: PlatformPosition = {
              "--platform-x": `${(x / diagramSize.width) * 100}%`,
              "--platform-y": `${(y / diagramSize.height) * 100}%`,
            };

            return (
              <div
                key={`${name}-${x}`}
                className={`group absolute top-(--platform-y) left-(--platform-x) grid aspect-square w-[clamp(26px,2.85vw,var(--tile-size,40px))] -translate-1/2 place-items-center
                  rounded-(--figma-radius-8) bg-[var(--tile-color,var(--figma-integration-blue))]
                  drop-shadow-[1px_1px_2px_color-mix(in_srgb,var(--tile-shadow-color,var(--figma-integration-blue-shadow))_20%,transparent)]
                  ${platformTiles[name]}`}
                data-platform={name}
                style={position}
              >
                <div className="aspect-square w-[var(--platform-mark-size,50%)] overflow-clip">
                  <SiteImage
                    alt=""
                    className="block h-auto w-full group-data-[platform=ads]:h-[137.14%]"
                    {...platformMarks[name]}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="site-container relative z-1 mt-4 flex flex-col items-center gap-7 text-center min-[75rem]:mt-0 min-[75rem]:gap-8" data-text-reveal-group>
        <Paragraph className="max-w-[535px]" data-text-reveal="copy">
          {content.closingDescription}
        </Paragraph>
        <ButtonLink href={content.action.href}>
          {content.action.label}
        </ButtonLink>
      </div>
    </section>
  );
}
