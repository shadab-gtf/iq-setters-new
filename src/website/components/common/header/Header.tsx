import { ArrowDown2, ArrowLeft, ArrowRight2, CloseCircle, HambergerMenu } from "iconsax-react";
import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import { SiteImage } from "@/website/components/common/SiteImage";
import { entry, heroButton } from "@/website/constants/heroMotion";
import type { HeaderProps } from "@/website/types/header";
import logo from "@/public/design/hero-logo.webp";
import { DesktopNavigation, type NavigationItem } from "./DesktopNavigation";
import { MegaMenuContent } from "./MegaMenuContent";
import { MobileNavigation } from "./MobileNavigation";

const headerEntry = `${entry} [--hero-entry-offset:var(--hero-header-entry-offset,-24px)] focus-within:animate-none`;

export default function Header({ homeHref, navigation, schedule }: HeaderProps) {
  const items: NavigationItem[] = navigation.map((item) => (
    "href" in item ? item : { label: item.label, id: item.menu.id, body: <MegaMenuContent content={item.menu} /> }
  ));

  return (
    <header data-website-header className="site-container absolute top-(--header-top) left-1/2 z-20 grid -translate-x-1/2 grid-cols-[1fr_auto] items-center [--header-top:22px] md:[--header-top:32px] desktop:grid-cols-[1fr_auto_1fr] desktop:[--header-top:60px]">
      <a href={homeHref} className={`inline-flex min-h-11 w-fit items-center ${headerEntry}`} aria-label="IQ Setters home">
        <SiteImage src={logo} alt="IQ Setters" width={144} height={27} className="h-auto w-36 max-md:w-[124px]" sizes="(min-width: 768px) 144px, 124px" loading="eager" fetchPriority="low" />
      </a>
      <DesktopNavigation
        items={items}
        entryClassName={`[--hero-entry-delay:32ms] ${headerEntry}`}
        chevron={<ArrowDown2 size={12} color="currentColor" aria-hidden="true" />}
      />
      <div className={`hidden justify-self-end desktop:block [--hero-entry-delay:64ms] ${headerEntry}`}>
        <ButtonLink href={schedule.href} className={heroButton} data-header-demo>{schedule.label}</ButtonLink>
      </div>
      <MobileNavigation
        items={items}
        entryClassName={headerEntry}
        menuIcon={<HambergerMenu size={22} color="currentColor" aria-hidden="true" className="col-start-1 row-start-1 group-aria-expanded/menu:opacity-0 motion-safe:transition-opacity motion-safe:duration-180" />}
        closeIcon={<CloseCircle size={22} color="currentColor" aria-hidden="true" className="col-start-1 row-start-1 opacity-0 group-aria-expanded/menu:opacity-100 motion-safe:transition-opacity motion-safe:duration-180" />}
        backIcon={<ArrowLeft size={16} color="currentColor" aria-hidden="true" />}
        nextIcon={<ArrowRight2 size={16} color="currentColor" aria-hidden="true" />}
        action={<ButtonLink className="mt-2.5 w-full" href={schedule.href}>{schedule.label}</ButtonLink>}
      />
    </header>
  );
}
