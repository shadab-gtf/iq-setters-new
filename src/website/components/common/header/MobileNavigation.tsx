"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMenuDisclosure, warmMenuMotion } from "@/website/hooks/useMenuDisclosure";
import { isActivePath } from "@/website/utils/activeNavigation";
import type { NavigationItem } from "./DesktopNavigation";
import styles from "./MegaMenu.module.css";

interface MobileNavigationProps {
  items: readonly NavigationItem[];
  action: ReactNode;
  menuIcon: ReactNode;
  closeIcon: ReactNode;
  backIcon: ReactNode;
  nextIcon: ReactNode;
  entryClassName?: string;
}

export function MobileNavigation({ items, action, menuIcon, closeIcon, backIcon, nextIcon, entryClassName }: MobileNavigationProps) {
  const { menu, panelRef, scrimRef, openMenu, closeMenu } = useMenuDisclosure();
  const [category, setCategory] = useState<Exclude<NavigationItem, { href: string }> | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const nextFocus = useRef<string | null>(null);
  const open = menu?.open ?? false;
  const pathname = usePathname();

  function dismiss(restoreFocus = false) {
    if (restoreFocus) toggleRef.current?.focus({ preventScroll: true });
    closeMenu();
  }

  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
    if (nextFocus.current) {
      document.getElementById(nextFocus.current)?.focus({ preventScroll: true });
      nextFocus.current = null;
    }
  }, [category, panelRef]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 65.625rem)");
    function onDesktop() {
      if (desktop.matches) closeMenu();
    }
    function onOutside(event: PointerEvent) {
      const target = event.target;
      if (target instanceof Node && (target === scrimRef.current || !rootRef.current?.contains(target))) {
        if (panelRef.current?.contains(document.activeElement)) toggleRef.current?.focus({ preventScroll: true });
        closeMenu();
      }
    }
    desktop.addEventListener("change", onDesktop);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      desktop.removeEventListener("change", onDesktop);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [open, closeMenu, panelRef, scrimRef]);

  return (
    <div
      ref={rootRef}
      className="desktop:hidden"
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) dismiss();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.preventDefault();
        dismiss(true);
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        className={`group/menu grid size-11 cursor-pointer touch-manipulation place-items-center rounded-full border border-[color-mix(in_srgb,var(--figma-warm-border)_30%,transparent)] bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-action ${entryClassName ?? ""}`}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls={menu ? "mobile-navigation" : undefined}
        onPointerDown={warmMenuMotion}
        onFocus={warmMenuMotion}
        onClick={() => {
          if (open) dismiss();
          else {
            setCategory(null);
            openMenu("mobile");
          }
        }}
      >
        {menuIcon}
        {closeIcon}
      </button>
      {menu && (
        <>
          <div ref={scrimRef} className={styles.scrim} data-open={open} aria-hidden="true" />
          <div
            ref={panelRef}
            id="mobile-navigation"
            className={`${styles.surface} ${styles.mobilePanel}`}
            data-open={open}
            data-lenis-prevent
            inert={!open}
            onClick={(event) => {
              const target = event.target;
              if (target instanceof Element && target.closest("a")) dismiss(true);
            }}
          >
            <nav aria-label="Mobile navigation">
              {category ? (
                <>
                  <button
                    type="button"
                    id="mobile-menu-back"
                    className={styles.back}
                    onClick={() => {
                      nextFocus.current = `mobile-menu-${category.id}`;
                      setCategory(null);
                    }}
                  >{backIcon} Back</button>
                  <div key={category.id} className={styles.mobileCategory}>{category.body}</div>
                </>
              ) : (
                <>
                  <ul role="list" className={styles.mobileLinks}>
                    {items.map((item) => (
                      <li key={item.label}>
                        {"href" in item ? (
                          <a className={styles.mobileLink} href={item.href} aria-current={isActivePath(pathname, item.activePaths) ? "page" : undefined}>{item.label}</a>
                        ) : (
                          <button
                            type="button"
                            id={`mobile-menu-${item.id}`}
                            className={styles.mobileLink}
                            data-current={isActivePath(pathname, item.activePaths) || undefined}
                            onClick={() => {
                              nextFocus.current = "mobile-menu-back";
                              setCategory(item);
                            }}
                          >{item.label}{nextIcon}</button>
                        )}
                      </li>
                    ))}
                  </ul>
                  {action}
                </>
              )}
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
