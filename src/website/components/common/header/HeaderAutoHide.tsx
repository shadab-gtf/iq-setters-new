"use client";

import { useEffect } from "react";

/** Pixels the page must move in one direction before the header reacts, so small jitters are ignored. */
const intent = 6;

/**
 * Hides the fixed header while the reader scrolls down and brings it back as soon as they scroll up.
 * It only toggles `data-scrolled` and `data-hidden` on the header; CSS does the sliding with `translate`,
 * so nothing re-renders and the motion stays on the compositor. One passive listener, one read per frame.
 */
export function HeaderAutoHide() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-website-header]");
    if (!header) return;

    let lastY = Math.max(0, window.scrollY);
    let frame = 0;

    // An open menu or keyboard focus inside the header always keeps it on screen.
    const mustStay = () => header.matches(":focus-within") || header.querySelector('[aria-expanded="true"], [data-open="true"]') !== null;

    function update() {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      // Stay put near the top, where the header sits in its natural place over the hero.
      const nearTop = y < header!.offsetHeight + 80;

      header!.toggleAttribute("data-scrolled", y > 4);
      if (nearTop || mustStay()) header!.removeAttribute("data-hidden");
      else if (delta > intent) header!.setAttribute("data-hidden", "");
      else if (delta < -intent) header!.removeAttribute("data-hidden");

      if (nearTop || Math.abs(delta) > intent) lastY = y;
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function reveal() {
      header!.removeAttribute("data-hidden");
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", reveal);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", reveal);
      header.removeAttribute("data-hidden");
      header.removeAttribute("data-scrolled");
    };
  }, []);

  return null;
}
