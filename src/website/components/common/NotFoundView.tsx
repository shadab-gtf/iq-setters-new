import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import { RequestedPath } from "@/website/components/common/RequestedPath";
import { SiteImage } from "@/website/components/common/SiteImage";
import { SuggestionLinks } from "@/website/components/common/SuggestionLinks";
import type { NotFoundContent } from "@/website/types/notFound";
import gradient from "@/public/design/hero-gradient.webp";

const rise = "motion-safe:animate-[intro-rise_900ms_cubic-bezier(0.22,1,0.36,1)_both]";

/**
 * The 404: a large "404" whose zero is the IQ ring (it rolls into place once, on load), a plain statement of what
 * happened with the address that was asked for, two ways out, and the pages people most often want.
 */
export function NotFoundView({ content }: { content: NotFoundContent }) {
  return (
    <section aria-labelledby="not-found-title" className="relative isolate overflow-clip bg-page">
      {/* Fades in below the ring, so the emblem (painted on the page colour) never sits on the gradient. */}
      <SiteImage
        className="absolute inset-x-0 bottom-0 -z-10 h-[62%] w-full object-cover object-bottom opacity-80 [mask-image:linear-gradient(to_bottom,transparent,black_55%)]"
        src={gradient}
        alt=""
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
      />

      <div className="site-container flex flex-col items-center pt-[clamp(128px,11vw,168px)] pb-[clamp(56px,7vw,104px)] text-center">
        <p className="flex items-center justify-center text-[clamp(112px,19vw,272px)]/[0.9] font-light tracking-[-0.06em] text-ink select-none">
          <span className="sr-only">{content.codeLabel}</span>
          <span aria-hidden="true" className={rise}>4</span>
          <span aria-hidden="true" className="relative mx-[0.04em] inline-block size-[0.86em] motion-safe:animate-[ring-settle_1300ms_cubic-bezier(0.22,1,0.36,1)_120ms_both]">
            <SiteImage src="/design/iq-emblem-poster.webp" alt="" width={600} height={600} sizes="(min-width: 1440px) 240px, 19vw" className="absolute inset-0 size-full object-contain mix-blend-darken" />
          </span>
          <span aria-hidden="true" className={`${rise} [animation-delay:90ms]`}>4</span>
        </p>

        <h1 id="not-found-title" className={`mt-[clamp(20px,2.4vw,36px)] max-w-[16ch] text-[clamp(30px,3.4vw,48px)]/[1.15] font-normal tracking-[-0.02em] text-balance text-ink ${rise} [animation-delay:220ms]`}>
          {content.title}
        </h1>
        <div className={`mt-5 flex max-w-[560px] flex-col items-center gap-3 ${rise} [animation-delay:300ms]`}>
          <RequestedPath lead={content.addressLead} />
          <p className="text-[clamp(16px,1.25vw,18px)]/[1.6] font-light text-muted">{content.description}</p>
        </div>
        <div className={`mt-[clamp(28px,3vw,40px)] flex flex-wrap justify-center gap-3 ${rise} [animation-delay:380ms]`}>
          <ButtonLink href={content.primary.href}>{content.primary.label}</ButtonLink>
          <ButtonLink href={content.secondary.href} variant="outline">{content.secondary.label}</ButtonLink>
        </div>

        <SuggestionLinks id="not-found-suggestions" title={content.suggestionsTitle} links={content.suggestions} />
      </div>
    </section>
  );
}
