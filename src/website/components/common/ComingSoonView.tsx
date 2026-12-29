import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import { SiteImage } from "@/website/components/common/SiteImage";
import { SuggestionLinks } from "@/website/components/common/SuggestionLinks";
import SubHeading from "@/website/components/common/typography/SubHeading";
import type { ComingSoonContent, ComingSoonPage } from "@/website/types/comingSoon";
import gradient from "@/public/design/hero-gradient.webp";

const rise = "motion-safe:animate-[intro-rise_900ms_cubic-bezier(0.22,1,0.36,1)_both]";

interface ComingSoonViewProps {
  content: ComingSoonContent;
  page: ComingSoonPage;
}

/**
 * Stands in at the final address of a page that isn't built yet: what the page will cover, a way to get the
 * same answer now (talk to the team), and the pages that are live.
 */
export function ComingSoonView({ content, page }: ComingSoonViewProps) {
  return (
    <section aria-labelledby="coming-soon-title" className="relative isolate overflow-clip bg-page">
      <SiteImage
        className="absolute inset-x-0 bottom-0 -z-10 h-[62%] w-full object-cover object-bottom opacity-80 [mask-image:linear-gradient(to_bottom,transparent,black_55%)]"
        src={gradient}
        alt=""
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
      />

      <div className="site-container flex flex-col items-center pt-[clamp(128px,11vw,168px)] pb-[clamp(56px,7vw,104px)] text-center">
        <span aria-hidden="true" className="relative block size-[clamp(96px,9vw,132px)] motion-safe:animate-[ring-settle_1300ms_cubic-bezier(0.22,1,0.36,1)_both]">
          <SiteImage src="/design/iq-emblem-poster.webp" alt="" width={600} height={600} sizes="132px" className="absolute inset-0 size-full object-contain mix-blend-darken" />
        </span>

        <SubHeading weight="regular" className={`mt-[clamp(24px,2.6vw,36px)] rounded-[var(--figma-radius-20)] border border-[color-mix(in_srgb,var(--figma-warm-border)_40%,transparent)] bg-page/30 px-7 py-2 shadow-[0_1px_6px_var(--figma-shadow-05)] ${rise} [animation-delay:120ms]`}>
          {content.eyebrow}
        </SubHeading>
        <h1 id="coming-soon-title" className={`mt-[clamp(20px,2.2vw,32px)] max-w-[18ch] text-[clamp(32px,4vw,56px)]/[1.12] font-normal tracking-[-0.02em] text-balance text-ink ${rise} [animation-delay:200ms]`}>
          {content.title.replace("{name}", page.name)}
        </h1>
        <div className={`mt-5 max-w-[580px] ${rise} [animation-delay:280ms]`}>
          <p className="text-[clamp(16px,1.25vw,18px)]/[1.6] font-light text-pretty text-ink">{page.summary}</p>
          <p className="mt-2 text-[clamp(15px,1.1vw,16px)]/[1.6] font-light text-muted">{content.note}</p>
        </div>
        <div className={`mt-[clamp(28px,3vw,40px)] flex flex-wrap justify-center gap-3 ${rise} [animation-delay:360ms]`}>
          <ButtonLink href={content.primary.href}>{content.primary.label}</ButtonLink>
          <ButtonLink href={content.secondary.href} variant="outline">{content.secondary.label}</ButtonLink>
        </div>

        <SuggestionLinks id="coming-soon-suggestions" title={content.suggestionsTitle} links={content.suggestions} />
      </div>
    </section>
  );
}
