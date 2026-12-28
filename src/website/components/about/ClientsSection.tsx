import { SiteImage } from "@/website/components/common/SiteImage";
import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import { RevealWords } from "@/website/components/common/motion/RevealWords";
import Heading from "@/website/components/common/typography/Heading";
import Para from "@/website/components/common/typography/Para";
import type { ClientLogo, ClientsContent } from "@/website/types/about";

// Repeat the logos so one copy of a row is wider than the panel, then render that copy twice for the loop.
const REPEAT = 3;

function LogoRow({ logos, reverse = false }: { logos: readonly ClientLogo[]; reverse?: boolean }) {
  const ordered = reverse ? [...logos].reverse() : logos;
  const copy = Array.from({ length: REPEAT }, () => ordered).flat();

  return (
    <div className="flex w-max motion-safe:animate-marquee motion-safe:group-hover/clients:[animation-play-state:paused] [--marquee-duration:36s] data-[reverse]:[animation-direction:reverse]" data-reverse={reverse || undefined}>
      {[0, 1].map((pass) => (
        <ul key={pass} className="flex shrink-0 gap-5 pe-5" aria-hidden={pass === 1 || undefined} role="list">
          {copy.map((logo, index) => (
            <li
              key={`${logo.name}-${index}`}
              className="grid h-[87px] shrink-0 place-items-center rounded-(--figma-radius-12) border border-[color-mix(in_srgb,var(--figma-red)_6%,transparent)] bg-white/70 px-8"
            >
              <SiteImage
                src={logo.src}
                alt={pass === 0 && index < logos.length ? logo.name : ""}
                width={logo.width}
                height={logo.height}
                sizes={`${logo.width}px`}
                className="block h-auto max-w-none"
                style={{ width: logo.width }}
              />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function ClientsSection({ content }: { content: ClientsContent }) {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="bg-page py-[clamp(60px,8.33vw,120px)]">
      <div className="site-container grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,842px)] lg:justify-between">
        <RevealGroup>
          <Heading id="clients-heading" reveal="heading">
            <span className="block text-brand-red"><RevealWords>{content.accent}</RevealWords></span>{" "}
            <RevealWords>{content.title}</RevealWords>
          </Heading>
          <Para variant="inherit" reveal="copy" className="mt-6 max-w-[260px] text-xs/[18px] text-muted lg:mt-[45px]">
            {content.description}
          </Para>
        </RevealGroup>

        {/* Pink panel with red hairlines top and bottom; both edges fade into the page.
            The minmax(0,1fr) tracks stop the max-content marquee from widening the page. */}
        <div
          data-rise-reveal
          className="group/clients relative grid grid-cols-[minmax(0,1fr)] gap-5 overflow-clip rounded-(--figma-radius-40) bg-blush py-10 [--edge-fade:clamp(40px,10vw,101px)] [mask-image:linear-gradient(90deg,transparent,#000_var(--edge-fade),#000_calc(100%_-_var(--edge-fade)),transparent)] md:gap-8 md:py-[60px] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent,var(--figma-red)_48.5%,transparent)] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[linear-gradient(90deg,transparent,var(--figma-red)_48.5%,transparent)]"
        >
          <LogoRow logos={content.logos} />
          <LogoRow logos={content.logos} reverse />
        </div>
      </div>
    </section>
  );
}
