"use client";

import { usePageScrollbar } from "@/website/hooks/usePageScrollbar";

export function PageScrollbar() {
  const controlRef = usePageScrollbar();

  return (
    <div data-page-scrollbar className="fixed top-1/2 right-[clamp(12px,2.1vw,36px)] z-40 hidden h-[min(20dvh,10rem)] w-8 -translate-y-1/2 desktop:pointer-fine:data-scrollable:block forced-colors:hidden!">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-1.5 left-1/2 w-5 -translate-x-1/2 rounded-full bg-brand-red shadow-[0_2px_20px_5px_color-mix(in_srgb,var(--figma-white)_5%,transparent)]" />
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
        className="absolute top-3 left-1/2 h-[calc(100%-1.5rem)] w-full -translate-x-1/2 cursor-grab touch-none appearance-none rounded-sm bg-transparent
          [--scrollbar-thumb-length:min(5dvh,2.5rem)] [direction:ltr] [writing-mode:vertical-lr]
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-action
          [&::-webkit-slider-runnable-track]:h-full [&::-webkit-slider-runnable-track]:bg-transparent
          [&::-webkit-slider-thumb]:h-(--scrollbar-thumb-length) [&::-webkit-slider-thumb]:w-1.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
          [&::-moz-range-track]:h-full [&::-moz-range-track]:bg-transparent
          [&::-moz-range-thumb]:h-(--scrollbar-thumb-length) [&::-moz-range-thumb]:w-1.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white"
      />
    </div>
  );
}
