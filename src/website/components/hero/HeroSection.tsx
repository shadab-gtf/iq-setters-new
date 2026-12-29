import { SiteImage } from "@/website/components/common/SiteImage";

import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import { RevealPhrase } from "@/website/components/common/motion/RevealPhrase";
import { entry, heroButton } from "@/website/constants/heroMotion";
import SubHeading from "@/website/components/common/typography/SubHeading";
import Heading from "@/website/components/common/typography/Heading";
import Para from "@/website/components/common/typography/Para";
import type { HeroSectionData } from "@/website/types/hero";
import gradient from "@/public/design/hero-gradient.webp";

const metricSurface = "rounded-[var(--figma-radius-20)] border bg-page/30 shadow-[0_1px_6px_var(--figma-shadow-05)]";

/**
 * `home`: the full-height homepage hero.
 * `page`: the compact inner-page hero, 620px tall on desktop, with a smaller, faded emblem.
 */
type HeroVariant = "home" | "page";

const variantStyles: Record<HeroVariant, { section: string; emblem: string; copy: string }> = {
  home: {
    section: "md:min-h-[748px] desktop:min-h-[812px]",
    emblem: "top-[86px] w-44 md:top-[124px] md:w-[212px] desktop:top-[155px]",
    copy: "pt-[162px] pb-[72px] md:pt-[215px] md:pb-[100px] desktop:pt-[249px] desktop:pb-[120px]",
  },
  page: {
    section: "md:min-h-[560px] desktop:min-h-[620px]",
    emblem: "top-[96px] w-32 md:top-[140px] md:w-[140px] desktop:top-[170px] desktop:w-[150px]",
    copy: "pt-[150px] pb-[64px] md:pt-[200px] md:pb-[72px] desktop:pt-[240px] desktop:pb-[80px]",
  },
};

/**
 * Figma "Ellipse 3", on every hero: a 1280×596 #F7F7F7 ellipse with Layer blur 400, above the gradient and emblem
 * and behind the copy. Drawn as a radial gradient that fades over the same spread as the blur, because a 200px
 * blur filter is one of the most expensive things to paint on a phone and delays the first frame.
 */
const veil =
  "-top-[clamp(64px,13.9vw,200px)] h-[calc(min(596px,100%)+2*clamp(64px,13.9vw,200px))] w-[calc(min(1280px,100%)+2*clamp(64px,13.9vw,200px))] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--figma-page)_70%,transparent),color-mix(in_srgb,var(--figma-page)_56%,transparent)_38%,color-mix(in_srgb,var(--figma-page)_28%,transparent)_68%,transparent)]";

interface HeroSectionProps {
  content: HeroSectionData;
  variant?: HeroVariant;
}

export default function HeroSection({ content, variant = "home" }: HeroSectionProps) {
  const { actions, description, eyebrow, metrics, title } = content;
  const styles = variantStyles[variant];

  return (
    <section id="top" data-website-hero data-hero-variant={variant} className={`relative isolate flow-root overflow-clip bg-page ${styles.section}`} aria-labelledby="hero-title">
      {/*
        Phones get a 2.5 KB copy: the gradient is soft enough that it looks the same, and it carries so little detail
        that Chrome doesn't count it as the page's largest paint, so the headline is measured instead. Larger screens
        get the full image, preloaded.
      */}
      <link rel="preload" as="image" href={gradient.src} media="(min-width: 48rem)" fetchPriority="high" />
      <picture>
        <source media="(max-width: 47.99rem)" srcSet="/design/hero-gradient-sm.webp" width={960} height={541} />
        <SiteImage className="absolute inset-0 -z-30 size-full object-cover object-bottom" src={gradient} alt="" loading="eager" unoptimized />
      </picture>
      <div className={`absolute left-1/2 -z-20 aspect-square -translate-x-1/2 mix-blend-darken ${styles.emblem}`} aria-hidden="true">
        <SiteImage
          src="/design/iq-emblem-poster.webp"
          alt=""
          width={600}
          height={600}
          sizes="212px"
          className="absolute inset-0 size-full object-contain"
        />
        <video className="absolute inset-0 size-full object-contain opacity-0 data-[playing]:opacity-100 motion-safe:transition-opacity motion-safe:duration-200" aria-hidden="true" muted playsInline preload="none" data-hero-emblem />
      </div>
      {/* Figma's second blurred ellipse (640×374, blur 200) as a gradient: same falloff, none of the filter's paint cost. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-400px] left-1/2 -z-10 h-[1548px] w-[2080px] max-w-none -translate-x-1/2 bg-[radial-gradient(40.4%_37.1%_at_50%_50%,color-mix(in_srgb,var(--figma-page)_92%,transparent),color-mix(in_srgb,var(--figma-page)_80%,transparent)_45%,color-mix(in_srgb,var(--figma-page)_46%,transparent)_76%,color-mix(in_srgb,var(--figma-page)_14%,transparent)_90%,transparent)] max-md:top-[-270px] max-md:h-[982px] max-md:w-[1320px] [--scroll-parallax-distance:24px]"
        data-scroll-parallax
      />
      <div className={`pointer-events-none absolute left-1/2 -z-10 -translate-x-1/2 ${veil}`} aria-hidden="true" />
      <div data-hero-copy className={`site-container relative flex flex-col items-center text-center motion-safe:transition-opacity motion-safe:duration-180 ${styles.copy}`}>
        <SubHeading weight="regular" className={`${metricSurface} border-[color-mix(in_srgb,var(--figma-warm-border)_40%,transparent)] px-7 py-2 ${entry}`}>{eyebrow}</SubHeading>
        <Heading as="h1" className="mt-[47px] max-md:mt-[34px] max-md:[--hero-phrase-duration:680ms]" id="hero-title">
          <RevealPhrase>{title.start}</RevealPhrase>{" "}
          <RevealPhrase delay={78}><span className="text-brand-red">{title.accent}</span>{title.afterAccent}</RevealPhrase>{" "}
          <RevealPhrase delay={164} className="block">{title.end}</RevealPhrase>
        </Heading>
        <Para className={`mt-12 max-w-[735px] max-md:mt-[26px] [--hero-entry-delay:100ms] ${entry}`}>{description}</Para>
        {metrics && metrics.length > 0 && (
          <dl className={`mt-7 flex flex-wrap justify-center gap-6 max-md:mt-6 max-md:gap-2 [--hero-entry-delay:160ms] ${entry}`}>
            {metrics.map(({ label, value }) => (
              <div className={`${metricSurface} flex items-center justify-center gap-1.5 border-[color-mix(in_srgb,var(--figma-warm-border)_20%,transparent)] px-7 py-[11px] text-[10px] leading-[14px] font-light tracking-[.5px] uppercase max-md:px-3 max-md:py-2`} key={label}>
                <dt>{label}</dt>
                <dd className="order-first text-[12px] font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {actions && (
          <div className="mt-12 flex flex-wrap justify-center gap-5 max-md:mt-7 max-md:gap-2.5 max-[450px]:w-full max-[450px]:max-w-[300px] max-[450px]:[&>a]:w-full">
            <ButtonLink href={actions.demo.href} className={`${heroButton} ${entry} [--hero-entry-delay:200ms]`}>{actions.demo.label}</ButtonLink>
            <ButtonLink href={actions.explore.href} variant="secondary" className={`${heroButton} ${entry} [--hero-entry-delay:236ms]`}>{actions.explore.label}</ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
