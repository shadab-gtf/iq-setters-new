"use client";

import { useEffect, useRef } from "react";

export function PageScrollbar() {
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

  return (
    <div data-page-scrollbar className="fixed top-1/2 right-[clamp(12px,2.1vw,36px)] z-40 hidden h-[min(40dvh,20rem)] w-8 -translate-y-1/2 desktop:pointer-fine:data-scrollable:block forced-colors:hidden!">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 rounded-full bg-white/80" />
      <input
        ref={controlRef}
        data-page-scrollbar-control
        type="range"
        aria-label="Page scroll position"
        aria-orientation="vertical"
        min={0}
        max={100}
        step="any"
        defaultValue={0}
        className="absolute inset-x-0 top-2 h-[calc(100%-1rem)] w-full cursor-ns-resize touch-none appearance-none rounded-sm bg-transparent [direction:ltr] [writing-mode:vertical-lr] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-action [&::-webkit-slider-runnable-track]:h-full [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:h-[min(10dvh,5rem)] [&::-webkit-slider-thumb]:w-[3px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-red [&::-moz-range-track]:h-full [&::-moz-range-track]:bg-transparent [&::-moz-range-thumb]:h-[min(10dvh,5rem)] [&::-moz-range-thumb]:w-[3px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-brand-red"
      />
    </div>
  );
}
