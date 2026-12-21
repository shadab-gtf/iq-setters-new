"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CloseCircle, HambergerMenu } from "iconsax-react";

import type { SiteLink } from "@/types/landing";

interface MobileNavigationProps {
  items: readonly SiteLink[];
  action: ReactNode;
  summaryClassName?: string;
}

export function MobileNavigation({ items, action, summaryClassName = "" }: MobileNavigationProps) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 65.625rem)");
    function closeOnDesktop() {
      if (desktop.matches && menuRef.current) menuRef.current.open = false;
    }

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function closeMenu(restoreFocus: boolean) {
    if (menuRef.current) menuRef.current.open = false;
    if (restoreFocus) summaryRef.current?.focus({ preventScroll: true });
  }

  return (
    <details
      ref={menuRef}
      className="group/menu relative desktop:hidden [--mobile-menu-duration:280ms] motion-safe:supports-[interactivity:inert]:[&::details-content]:[content-visibility:visible] motion-safe:not-open:[&::details-content]:transition-[content-visibility] motion-safe:not-open:[&::details-content]:duration-(--mobile-menu-duration) motion-safe:not-open:[&::details-content]:transition-discrete"
      onToggle={(event) => {
        if (panelRef.current && !CSS.supports("interactivity", "inert")) {
          panelRef.current.inert = !event.currentTarget.open;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuRef.current?.open) {
          event.preventDefault();
          closeMenu(true);
        }
      }}
    >
      <summary ref={summaryRef} className={`grid size-11 cursor-pointer touch-manipulation list-none place-items-center rounded-full border border-[color-mix(in_srgb,var(--figma-warm-border)_30%,transparent)] bg-white/70 [&::-webkit-details-marker]:hidden ${summaryClassName}`}>
        <HambergerMenu size={22} color="currentColor" aria-hidden="true" className="col-start-1 row-start-1 group-open/menu:opacity-0 motion-safe:transition-opacity motion-safe:duration-180" />
        <CloseCircle size={22} color="currentColor" aria-hidden="true" className="col-start-1 row-start-1 opacity-0 group-open/menu:opacity-100 motion-safe:transition-opacity motion-safe:duration-180" />
        <span className="sr-only">Navigation menu</span>
      </summary>
      <div
        ref={panelRef}
        data-lenis-prevent
        className="pointer-events-none absolute top-[54px] right-0 max-h-[calc(100dvh-102px)] w-[min(320px,calc(100vw-var(--figma-gutter)*2))] overflow-y-auto overscroll-contain rounded-[var(--figma-radius-18)] border border-brand-red/20 bg-white px-5 pt-3 pb-5 opacity-0 shadow-xl [interactivity:inert] group-open/menu:pointer-events-auto group-open/menu:opacity-100 group-open/menu:[interactivity:auto] motion-safe:-translate-y-2 motion-safe:transition-[translate,opacity] motion-safe:duration-(--mobile-menu-duration) motion-safe:ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-safe:group-open/menu:translate-y-0 motion-safe:group-open/menu:starting:-translate-y-2 motion-safe:group-open/menu:starting:opacity-0"
        onClick={(event) => {
          const link = event.target instanceof Element ? event.target.closest("a") : null;
          if (link) closeMenu(!link.getAttribute("href")?.startsWith("#"));
        }}
      >
        <nav aria-label="Main navigation">
          <ul>
            {items.map((item) => (
              <li key={item.label}>
                <a className="flex min-h-11 items-center text-[12px] tracking-[.5px] uppercase transition-colors hover:text-brand-action motion-reduce:transition-none" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {action}
      </div>
    </details>
  );
}
