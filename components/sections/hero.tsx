import type { CSSProperties } from "react";
import { SiteImage } from "@/components/ui/site-image";

import { ButtonLink } from "@/components/ui/button-link";
import { MobileNavigation } from "@/components/sections/mobile-navigation";
import { Eyebrow, Heading, Paragraph } from "@/components/ui/typography";
import type { HeroContent } from "@/types/landing";
import logo from "@/public/design/hero-logo.webp";
import gradient from "@/public/design/hero-gradient.webp";

const metricSurface = "rounded-[var(--figma-radius-20)] border bg-page/30 shadow-[0_1px_6px_var(--figma-shadow-05)]";
const heroButton = "backdrop-blur-none! focus-visible:animate-none";
const entry = "motion-safe:animate-hero-entry";
const headerEntry = `${entry} [--hero-entry-offset:-24px] focus-within:animate-none`;

function HeroRevealPhrase({ text, delay, className = "inline-block" }: { text: string; delay: number; className?: string }) {
  const style: CSSProperties & { "--hero-phrase-delay": string } = { "--hero-phrase-delay": `${delay}ms` };

  return (
    <span className={`${className} [clip-path:inset(-0.12em)]`}>
      <span className="inline-block motion-safe:animate-hero-phrase" style={style}>{text}</span>
    </span>
  );
}

export function Hero({ content }: { content: HeroContent }) {
  const { actions, description, eyebrow, metrics, navigation, title } = content;

  return (
    <section id="top" className="relative isolate flow-root overflow-clip bg-page md:min-h-[748px] desktop:min-h-[812px]" aria-labelledby="hero-title">
      <SiteImage className="absolute inset-0 -z-30 size-full object-cover object-bottom" src={gradient} alt="" loading="eager" fetchPriority="high" unoptimized />
      <div className="absolute top-[86px] left-1/2 -z-20 aspect-square w-44 -translate-x-1/2 mix-blend-darken md:top-[124px] md:w-[212px] desktop:top-[155px]" aria-hidden="true">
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
      <SiteImage
        className="pointer-events-none absolute top-[-400px] left-1/2 -z-10 h-[1548px] w-[2080px] max-w-none -translate-x-1/2 max-md:top-[-270px] max-md:h-auto max-md:w-[1320px]"
        src="/design/5b63a7de30ae4064.svg"
        width={2080}
        height={1548}
        alt=""
        unoptimized
      />
      <header className="site-container absolute top-[22px] left-1/2 z-20 grid -translate-x-1/2 grid-cols-[1fr_auto] items-center md:top-8 desktop:top-[60px] desktop:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className={`inline-flex min-h-11 w-fit items-center ${headerEntry}`} aria-label="IQ Setters home">
          <SiteImage src={logo} alt="IQ Setters" width={144} height={27} className="h-auto w-36 max-md:w-[124px]" loading="eager" fetchPriority="low" unoptimized />
        </a>
        <nav className={`hidden desktop:block [--hero-entry-delay:32ms] ${headerEntry}`} aria-label="Main navigation">
          <ul className="flex items-center gap-[clamp(18px,2.29vw,33px)]">
            {navigation.map((item) => (
              <li key={item.label}>
                <a className="flex min-h-11 items-center text-[12px] font-normal tracking-[.5px] text-[var(--figma-nav)] uppercase transition-colors hover:text-brand-action motion-reduce:transition-none" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={`hidden justify-self-end desktop:block [--hero-entry-delay:64ms] ${headerEntry}`}>
          <ButtonLink href={actions.schedule.href} className={heroButton}>{actions.schedule.label}</ButtonLink>
        </div>
        <MobileNavigation
          items={navigation}
          summaryClassName={headerEntry}
          action={<ButtonLink className="mt-2.5 w-full" href={actions.schedule.href}>{actions.schedule.label}</ButtonLink>}
        />
      </header>
      <div className="site-container flex flex-col items-center pt-[162px] pb-[72px] text-center md:pt-[215px] md:pb-[100px] desktop:pt-[249px] desktop:pb-[120px]">
        <Eyebrow weight="regular" className={`${metricSurface} border-[color-mix(in_srgb,var(--figma-warm-border)_40%,transparent)] px-7 py-2 [--hero-entry-offset:16px] ${entry}`}>{eyebrow}</Eyebrow>
        <Heading as="h1" className="mt-[47px] max-md:mt-[34px] max-md:[--hero-phrase-duration:680ms]" id="hero-title">
          <HeroRevealPhrase text={title.start} delay={0} />{" "}
          <HeroRevealPhrase text={title.accent} delay={78} className="inline-block text-brand-red" />{" "}
          <HeroRevealPhrase text={title.end} delay={164} className="block" />
        </Heading>
        <Paragraph className={`mt-12 max-w-[735px] max-md:mt-[26px] [--hero-entry-delay:200ms] ${entry}`}>{description}</Paragraph>
        <dl className={`mt-7 flex flex-wrap justify-center gap-6 max-md:mt-6 max-md:gap-2 [--hero-entry-delay:260ms] ${entry}`}>
          {metrics.map(({ label, value }) => (
            <div className={`${metricSurface} flex items-center justify-center gap-1.5 border-[color-mix(in_srgb,var(--figma-warm-border)_20%,transparent)] px-7 py-[11px] text-[10px] leading-[14px] font-light tracking-[.5px] uppercase max-md:px-3 max-md:py-2`} key={label}>
              <dt>{label}</dt>
              <dd className="order-first text-[12px] font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 flex flex-wrap justify-center gap-5 max-md:mt-7 max-md:gap-2.5 max-[450px]:w-full max-[450px]:max-w-[300px] max-[450px]:[&>a]:w-full">
          <ButtonLink href={actions.demo.href} className={`${heroButton} ${entry} [--hero-entry-delay:332ms]`}>{actions.demo.label}</ButtonLink>
          <ButtonLink href={actions.explore.href} variant="secondary" className={`${heroButton} ${entry} [--hero-entry-delay:376ms]`}>{actions.explore.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
