"use client";

import { useEffect, useRef } from "react";

export function usePageScrollbar() {
  const controlRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const control = controlRef.current;
    const rail = control?.parentElement;
    const scrollport = document.scrollingElement;
    if (!control || !rail || !scrollport) return;

    const desktop = window.matchMedia("(min-width: 65.625rem) and (pointer: fine) and (forced-colors: none)");
    let disconnect: (() => void) | undefined;

    const configure = () => {
      disconnect?.();
      disconnect = undefined;
      if (!desktop.matches) return;

      let scrollRange = 0;

      const update = () => {
        const progress = scrollRange > 0 ? Math.min(100, Math.max(0, (scrollport.scrollTop / scrollRange) * 100)) : 0;
        control.valueAsNumber = progress;
        const valueText = `${Math.round(progress)}%`;
        if (control.getAttribute("aria-valuetext") !== valueText) control.setAttribute("aria-valuetext", valueText);
      };

      const measure = () => {
        scrollRange = scrollport.scrollHeight - scrollport.clientHeight;
        rail.toggleAttribute("data-scrollable", scrollRange > 0);
        update();
      };

      const scrollToPosition = () => {
        window.scrollTo({ top: (control.valueAsNumber / 100) * scrollRange, behavior: "instant" });
      };

      const resize = new ResizeObserver(measure);
      resize.observe(document.body);
      window.addEventListener("resize", measure);
      window.addEventListener("scroll", update, { passive: true });
      control.addEventListener("input", scrollToPosition);
      measure();

      disconnect = () => {
        resize.disconnect();
        window.removeEventListener("resize", measure);
        window.removeEventListener("scroll", update);
        control.removeEventListener("input", scrollToPosition);
        rail.removeAttribute("data-scrollable");
      };
    };

    configure();
    desktop.addEventListener("change", configure);

    return () => {
      desktop.removeEventListener("change", configure);
      disconnect?.();
    };
  }, []);

  return controlRef;
}
