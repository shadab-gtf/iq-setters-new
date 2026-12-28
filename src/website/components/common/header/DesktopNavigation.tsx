"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";
import { useMenuDisclosure, warmMenuMotion } from "@/website/hooks/useMenuDisclosure";
import type { SiteLink } from "@/website/types/navigation";
import { isActivePath } from "@/website/utils/activeNavigation";
import styles from "./MegaMenu.module.css";

/** `activePaths`: internal pages this item owns; the item is marked current on them. */
export type NavigationItem =
  | (SiteLink & { activePaths?: readonly string[] })
  | { label: string; id: string; body: ReactNode; activePaths?: readonly string[] };

interface DesktopNavigationProps {
  items: readonly NavigationItem[];
  entryClassName: string;
  chevron: ReactNode;
}

export function DesktopNavigation({ items, entryClassName, chevron }: DesktopNavigationProps) {
  const { menu, panelRef, scrimRef, openMenu, closeMenu } = useMenuDisclosure(true);
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number>(undefined);
  const mouseOpened = useRef(false);
  const focusPanel = useRef(false);
  const active = menu?.open ? menu.id : null;
  const pathname = usePathname();

  function clearHover() {
    window.clearTimeout(hoverTimer.current);
  }

  function dismiss(restoreFocus = false) {
    clearHover();
    focusPanel.current = false;
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
    closeMenu();
  }

  function open(id: string, button: HTMLButtonElement, fromMouse = false) {
    clearHover();
    triggerRef.current = button;
    mouseOpened.current = fromMouse;
    openMenu(id);
  }

  function scheduleDismiss() {
    clearHover();
    if (mouseOpened.current && !panelRef.current?.contains(document.activeElement)) {
      hoverTimer.current = window.setTimeout(() => dismiss(), 125);
    }
  }

  function onLeaveFocus(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) dismiss();
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape" || !active) return;
    event.preventDefault();
    dismiss(true);
  }

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  useEffect(() => {
    if (!active) return;
    if (focusPanel.current) {
      panelRef.current?.querySelector("a")?.focus({ preventScroll: true });
      focusPanel.current = false;
    }

    function onOutside(event: PointerEvent) {
      const target = event.target;
      if (target instanceof Node && (target === scrimRef.current || !navRef.current?.contains(target))) {
        if (panelRef.current?.contains(document.activeElement)) triggerRef.current?.focus({ preventScroll: true });
        setClosed();
      }
    }

    function setClosed() {
      window.clearTimeout(hoverTimer.current);
      closeMenu();
    }

    const desktop = window.matchMedia("(min-width: 65.625rem)");
    function onResize() {
      if (!desktop.matches) setClosed();
    }

    document.addEventListener("pointerdown", onOutside);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      desktop.removeEventListener("change", onResize);
    };
  }, [active, closeMenu, panelRef, scrimRef]);

  return (
    <nav
      ref={navRef}
      className="hidden desktop:block"
      aria-label="Main navigation"
      onFocus={warmMenuMotion}
      onBlur={onLeaveFocus}
      onKeyDown={onKeyDown}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") warmMenuMotion(); }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") scheduleDismiss();
      }}
    >
      {menu && (
        <div
          ref={scrimRef}
          className={styles.scrim}
          data-open={menu.open}
          aria-hidden="true"
          onPointerEnter={(event) => { if (event.pointerType === "mouse" && active) scheduleDismiss(); }}
        />
      )}
      <ul className="flex items-center gap-[clamp(18px,2.29vw,33px)]">
        {items.map((item) => {
          if ("href" in item) {
            return (
              <li key={item.label}>
                <a href={item.href} aria-current={isActivePath(pathname, item.activePaths) ? "page" : undefined} className={`${styles.desktopLink} ${entryClassName}`} onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && !panelRef.current?.contains(document.activeElement)) dismiss();
                }}>{item.label}</a>
              </li>
            );
          }

          const selected = active === item.id;
          const panelId = `desktop-menu-${item.id}`;
          return (
            <li key={item.id}>
              <button
                type="button"
                id={`${panelId}-trigger`}
                className={`${styles.desktopLink} ${styles.trigger} ${entryClassName}`}
                aria-expanded={selected}
                data-current={isActivePath(pathname, item.activePaths) || undefined}
                aria-controls={menu?.id === item.id ? panelId : undefined}
                onClick={(event) => {
                  if (selected) dismiss();
                  else open(item.id, event.currentTarget, event.detail > 0);
                }}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowDown") return;
                  event.preventDefault();
                  if (selected) panelRef.current?.querySelector("a")?.focus({ preventScroll: true });
                  else {
                    focusPanel.current = true;
                    open(item.id, event.currentTarget);
                  }
                }}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse" || panelRef.current?.contains(document.activeElement)) return;
                  clearHover();
                  const button = event.currentTarget;
                  hoverTimer.current = window.setTimeout(() => open(item.id, button, true), active ? 35 : 65);
                }}
              >
                {item.label}
                <span className={styles.chevron} aria-hidden="true">{chevron}</span>
              </button>
              {menu?.id === item.id && (
                <div
                  ref={panelRef}
                  id={panelId}
                  className={`${styles.surface} ${styles.desktopPanel}`}
                  data-open={selected}
                  data-lenis-prevent
                  inert={!selected}
                  aria-labelledby={`${panelId}-trigger`}
                  onPointerEnter={clearHover}
                  onClick={(event) => {
                    const target = event.target;
                    if (target instanceof Element && target.closest("a")) dismiss(true);
                  }}
                >
                  <div className={styles.desktopBody}>{item.body}</div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
