import { SiteImage } from "@/website/components/common/SiteImage";
import type { SupportContent } from "@/website/types/support";
import { Card } from "@/website/components/common/Card";
import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import { RevealText } from "@/website/components/common/motion/RevealText";
import { RevealWords } from "@/website/components/common/motion/RevealWords";
import SubHeading from "@/website/components/common/typography/SubHeading";
import Heading from "@/website/components/common/typography/Heading";
import Para from "@/website/components/common/typography/Para";

interface SupportProps {
  content: SupportContent;
}

const envelopeParts = [
  { src: "/design/7fba65ab42d44349.svg", width: 15, height: 5, position: "top-[6.71px] left-[0.87px]" },
  { src: "/design/355df8e2ce7cc512.svg", width: 15, height: 8, position: "top-0 left-[0.87px]" },
  { src: "/design/eb07a22552fd6ad4.svg", width: 5, height: 10, position: "top-[0.84px] left-0" },
  { src: "/design/1fe221dcc39b14de.svg", width: 5, height: 10, position: "top-[0.84px] left-[11.76px]" },
];

const contactLinkClassName = "inline-flex min-h-11 items-center gap-3 text-xs text-(color:--figma-ink) hover:underline hover:underline-offset-[0.2em]";

export default function SupportSection({ content }: SupportProps) {
  return (
    <section
      id="contact"
      aria-labelledby="support-heading"
      className="relative isolate overflow-clip bg-page pt-[clamp(40px,4.2vw,60px)] pb-[clamp(64px,9.73vw,140px)] lg:pt-[216px]"
    >
      <div
        className="absolute -z-10 h-[649px] w-[max(1440px,141vw)] -translate-1/2 rotate-[16.76deg] overflow-clip opacity-10 top-[51.82%] left-[calc(50%+210px)] [mask-image:linear-gradient(transparent,var(--figma-black)_12%_88%,transparent)] after:absolute after:inset-0 after:[background:linear-gradient(var(--figma-page),transparent_49%,var(--figma-page))] [--scroll-parallax-distance:20px]"
        aria-hidden="true"
        data-scroll-parallax
      >
        <SiteImage
          src="/design/272fa5ec41109a73.png"
          width={2398}
          height={1348}
          sizes="(min-width: 1200px) 2040px, 142vw"
          alt=""
          className="absolute top-[-29.19%] h-auto w-full"
        />
      </div>
      <div className="site-container">
        <div className="relative mx-auto max-w-[1010px]">
          <Card
            as="div"
            className="min-h-[396px] bg-blush px-[clamp(24px,5.9vw,56px)] pt-[clamp(24px,5.9vw,56px)] pb-[344px] [--card-radius:clamp(24px,2.78vw,var(--figma-radius-40))] shadow-[0_4px_20px_var(--figma-shadow-10)] min-[576px]:pb-12 lg:pt-[50px] lg:pb-8"
          >
            <RevealGroup className="grid max-w-[448px] gap-6 min-[576px]:max-w-[56%] lg:max-w-[448px] lg:gap-[38px]">
              <SubHeading className="flex w-fit items-center gap-2.5 rounded-(--figma-radius-6) border border-(--figma-ink-20) bg-blush px-4 py-1.5 text-ink shadow-[1px_1px_5px_var(--figma-red-10)]">
                <SiteImage src="/design/be3d8f02d1012d43.svg" width={20} height={19} alt="" />
                <RevealText kind="eyebrow">{content.eyebrow}</RevealText>
              </SubHeading>
              <Heading as="h2" size="inherit" id="support-heading" className="text-[clamp(28px,3.5vw,36px)]/[1.15] tracking-[-0.0278em] text-ink [font-weight:var(--figma-weight-medium)]" reveal="heading">
                <span className="mb-2 block text-[clamp(36px,4.4vw,48px)]/none text-(color:--figma-red)"><RevealWords>{content.accent}</RevealWords></span>{" "}
                <RevealWords>{content.title}</RevealWords>
              </Heading>
              <Para>
                {content.description.map((line) => <span key={line} className="block" data-text-reveal="copy">{line}{" "}</span>)}
              </Para>
              <div className="-my-2 flex flex-wrap items-center gap-x-[clamp(20px,5vw,72px)] gap-y-1 lg:-mt-4">
                <a href={content.email.href} className={contactLinkClassName}>
                  <span className="relative block h-3 w-[17px]" aria-hidden="true">
                    {envelopeParts.map(({ src, width, height, position }) => (
                      <SiteImage key={src} src={src} width={width} height={height} alt="" className={`absolute max-w-none ${position}`} />
                    ))}
                  </span>
                  {content.email.label}
                </a>
                <a href={content.phone.href} className={contactLinkClassName}>
                  <SiteImage src="/design/9eca2a797126971a.svg" width={12} height={12} alt="" />
                  {content.phone.label}
                </a>
              </div>
            </RevealGroup>
          </Card>
          <div
            className="pointer-events-none absolute right-3 bottom-0 aspect-[411/517] w-[min(calc(100%-32px),232px)] min-[576px]:right-0 min-[576px]:w-[min(42%,411px)] lg:right-[15px] lg:w-[411px]"
            aria-hidden="true"
          >
            <div className="absolute top-[-12.57%] left-[18.73%] h-[70.6%] w-[88.32%] overflow-clip">
              <SiteImage
                src="/design/28f66d701044f22d.png"
                width={1122}
                height={1402}
                sizes="(max-width: 767px) 340px, 529px"
                alt=""
                className="absolute top-[-24.57%] left-[-22.47%] h-[181.14%] w-[145.69%] max-w-none origin-[50%_41.05%] object-fill"
                data-support-dial
              />
            </div>
            <div className="absolute inset-y-0 left-0 w-[92.21%] -scale-x-100 overflow-clip">
              <SiteImage
                src="/design/8cfe09bae51e2c19.png"
                width={1472}
                height={2616}
                sizes="(max-width: 767px) 245px, 379px"
                alt=""
                className="absolute top-[-29.9%] h-[130.3%] w-full object-fill"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
