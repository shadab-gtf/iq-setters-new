import { ArrowDown2, ArrowLeft, ArrowRight2, CloseCircle, HambergerMenu } from "iconsax-react";
import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import { SiteImage } from "@/website/components/common/SiteImage";
import { entry, heroButton } from "@/website/constants/heroMotion";
import type { HeaderProps } from "@/website/types/header";
import logo from "@/public/design/hero-logo.webp";
import { DesktopNavigation, type NavigationItem } from "./DesktopNavigation";
import { MegaMenuContent } from "./MegaMenuContent";
import { HeaderAutoHide } from "./HeaderAutoHide";
import { DemoEnquiry } from "@/website/components/common/enquiry/DemoEnquiry";
import { MobileNavigation } from "./MobileNavigation";
import { pagePath } from "@/website/utils/activeNavigation";

/**
 * Fixed, so it can come back on scroll up. At the top of the page it sits exactly where it always did;
 * once scrolled it moves up to 16px from the edge on a soft white pill, and slides away while scrolling down.
 * Only `translate` and the pill opacity animate.
 */
const headerScroll = "transition-[translate] duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none data-[scrolled]:translate-y-[calc(16px-var(--header-top))] data-[hidden]:data-[scrolled]:translate-y-[calc(-100%-var(--header-top))] before:pointer-events-none before:absolute before:-inset-x-3 before:-inset-y-2 before:-z-10 before:rounded-pill before:bg-white/85 before:opacity-0 before:shadow-[0_8px_30px_var(--figma-shadow-05)] before:backdrop-blur-xl before:transition-opacity before:duration-300 data-[scrolled]:before:opacity-100 desktop:before:-inset-x-6";

const headerEntry = `${entry} [--hero-entry-offset:var(--hero-header-entry-offset,-24px)] focus-within:animate-none`;

export default function Header({ homeHref, navigation, schedule }: HeaderProps) {
  // Each item lists the internal pages it owns, so the navigation can mark the current one.
  const items: NavigationItem[] = navigation.map((item) => {
    if ("href" in item) return { ...item, activePaths: [pagePath(item.href)].filter((path) => path !== null) };
    const activePaths = item.menu.groups.flatMap((group) => group.links.map((link) => (link.ownsPage === false ? null : pagePath(link.href)))).filter((path) => path !== null);
    return { label: item.label, id: item.menu.id, body: <MegaMenuContent content={item.menu} />, activePaths };
  });

  return (
    <header data-website-header className={`site-container fixed top-(--header-top) left-1/2 z-20 grid -translate-x-1/2 grid-cols-[1fr_auto] items-center [--header-top:22px] md:[--header-top:32px] desktop:grid-cols-[1fr_auto_1fr] desktop:[--header-top:60px] ${headerScroll}`}>
      <HeaderAutoHide />
      <DemoEnquiry triggerHref={schedule.href} />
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
