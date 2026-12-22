"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Gsap = typeof import("gsap")["gsap"];
interface MenuMotion {
  panel: HTMLDivElement;
  timeline: ReturnType<Gsap["timeline"]>;
  height: number;
}

interface MenuMotionLibrary {
  gsap: Gsap;
  expandEase: gsap.EaseFunction;
  contentEase: gsap.EaseFunction;
}

let gsapRequest: Promise<MenuMotionLibrary> | undefined;

function loadMenuMotion() {
  gsapRequest ??= Promise.all([import("gsap"), import("gsap/CustomEase")])
    .then(([{ gsap }, { CustomEase }]) => {
      gsap.registerPlugin(CustomEase);
      return {
        gsap,
        expandEase: CustomEase.create("iq-menu-expand", "0.3,0.05,0.2,1"),
        contentEase: CustomEase.create("iq-menu-content", "0.2,0.72,0.18,1"),
      };
    })
    .catch((error: unknown) => {
      gsapRequest = undefined;
      throw error;
    });
  return gsapRequest;
}

export function warmMenuMotion() {
  if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    void loadMenuMotion().catch(() => undefined);
  }
}

export function useMenuDisclosure(expandPanel = false) {
  const [menu, setMenu] = useState<{ id: string; open: boolean } | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<MenuMotion | null>(null);

  const openMenu = useCallback((id: string) => {
    setMenu((current) => current?.id === id && current.open ? current : { id, open: true });
  }, []);
  const closeMenu = useCallback(() => {
    setMenu((current) => current?.open ? { ...current, open: false } : current);
  }, []);

  const stopMotion = useCallback(() => {
    motionRef.current?.timeline.kill();
    motionRef.current = null;
  }, []);

  useEffect(() => stopMotion, [stopMotion]);

  useEffect(() => {
    const panel = panelRef.current;
    const scrim = scrimRef.current;
    if (!panel || !menu) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const body = expandPanel ? panel.firstElementChild : null;
    const opening = menu.open;
    let cancelled = false;

    function finish() {
      if (cancelled) return;
      if (opening) {
        if (body) panel?.style.removeProperty("height");
        return;
      }
      stopMotion();
      setMenu((current) => current === menu ? null : current);
    }

    function finishWithoutMotion() {
      if (cancelled || !panel) return;
      stopMotion();
      panel.style.opacity = opening ? "1" : "0";
      panel.style.transform = "none";
      panel.style.removeProperty("height");
      if (body instanceof HTMLElement) {
        body.style.removeProperty("opacity");
        body.style.removeProperty("transform");
      }
      if (scrim) scrim.style.opacity = opening ? "1" : "0";
      finish();
    }

    if (reducedMotion.matches) {
      queueMicrotask(finishWithoutMotion);
    } else {
      void loadMenuMotion().then(({ gsap, expandEase, contentEase }) => {
        if (cancelled) return;
        if (reducedMotion.matches) {
          finishWithoutMotion();
          return;
        }
        const previous = motionRef.current;
        const isNewPanel = previous?.panel !== panel;
        if (!opening && !previous && !panel.style.opacity) {
          finish();
          return;
        }

        const height = body?.getBoundingClientRect().height ?? 0;
        const visibleHeight = previous?.panel.style.height;
        const previousHeight = visibleHeight ? Number.parseFloat(visibleHeight) : previous?.height ?? 0;
        stopMotion();
        const timeline = gsap.timeline({ onComplete: finish });
        motionRef.current = { panel, timeline, height };

        if (body) {
          // Measure the content once and animate the absolute shell without resizing the page.
          const fromHeight = isNewPanel && opening ? previousHeight : panel.getBoundingClientRect().height;
          gsap.set(panel, { height: fromHeight });
          if (isNewPanel && opening) {
            gsap.set(body, { opacity: 0, y: -5 });
            if (previous) gsap.set(panel, { opacity: previous.panel.style.opacity || 1 });
          }

          timeline.to(panel, { height: opening ? height : 0, duration: 0.4, ease: expandEase }, 0);
          timeline.to(panel, { opacity: opening ? 1 : 0, duration: 0.14, ease: "sine.out" }, opening ? 0 : 0.26);
          timeline.to(body, { opacity: opening ? 1 : 0, duration: opening ? 0.23 : 0.16 }, opening && isNewPanel ? 0.06 : 0);
          timeline.to(body, { y: opening ? 0 : -5, duration: opening ? 0.32 : 0.21, ease: contentEase }, opening && isNewPanel ? 0.035 : 0);
        } else {
          timeline.to(panel, {
            opacity: opening ? 1 : 0,
            y: opening ? 0 : -9,
            duration: opening ? 0.44 : 0.34,
            ease: "sine.inOut",
          }, 0);
        }

        if (scrim) timeline.to(scrim, { opacity: opening ? 1 : 0, duration: opening ? 0.4 : 0.32, ease: "sine.inOut" }, 0);
      }).catch(finishWithoutMotion);
    }

    function handleReducedMotion() {
      if (!reducedMotion.matches) return;
      finishWithoutMotion();
    }
    reducedMotion.addEventListener("change", handleReducedMotion);

    return () => {
      cancelled = true;
      reducedMotion.removeEventListener("change", handleReducedMotion);
    };
  }, [expandPanel, menu, stopMotion]);

  return { menu, panelRef, scrimRef, openMenu, closeMenu };
}
