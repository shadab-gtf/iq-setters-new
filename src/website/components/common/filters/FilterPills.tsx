"use client";

import { useLayoutEffect, useRef } from "react";
import { cx } from "@/website/components/common/forms/controlStyles";

export interface FilterOption {
  id: string;
  label: string;
}

interface FilterPillsProps {
  filters: readonly FilterOption[];
  active: string;
  onSelect: (id: string) => void;
  /** Names the group for screen readers, e.g. "Filter open roles by team". */
  label: string;
  className?: string;
}

const slideEasing = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Pill toggle buttons with a navy pill that slides to the active one. On narrow screens the row scrolls
 * sideways and bleeds to the screen edges; the active pill is kept in view without scrolling the page.
 */
export function FilterPills({ filters, active, onSelect, label, className }: FilterPillsProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const pill = pillRef.current;
    if (!row || !pill) return;

    function place() {
      const button = row!.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!button) return;
      pill!.style.width = `${button.offsetWidth}px`;
      pill!.style.transform = `translate3d(${button.offsetLeft}px, 0, 0)`;
      // From the first placement on, the pill (not the button) draws the active state, and it slides.
      if (!row!.hasAttribute("data-ready")) {
        row!.setAttribute("data-ready", "");
        requestAnimationFrame(() => row!.setAttribute("data-sliding", ""));
      }
      const start = button.offsetLeft - 4;
      const end = button.offsetLeft + button.offsetWidth + 4;
      if (start < row!.scrollLeft) row!.scrollTo({ left: start, behavior: "smooth" });
      else if (end > row!.scrollLeft + row!.clientWidth) row!.scrollTo({ left: end - row!.clientWidth, behavior: "smooth" });
    }

    place();
    const resize = new ResizeObserver(place);
    resize.observe(row);
    return () => resize.disconnect();
  }, [active]);

  return (
    <div
      ref={rowRef}
      role="group"
      aria-label={label}
      className={cx(
        "group/filters relative -mx-1 flex gap-3 overflow-x-auto px-1 py-1 max-lg:mx-[calc(var(--figma-gutter)*-1)] max-lg:px-(--figma-gutter) [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-0 h-10 rounded-pill bg-navy opacity-0 group-data-[ready]/filters:opacity-100 group-data-[sliding]/filters:transition-[transform,width] group-data-[sliding]/filters:duration-500 motion-reduce:transition-none!"
        style={{ transitionTimingFunction: slideEasing }}
      />
      {filters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          aria-pressed={filter.id === active}
          onClick={() => onSelect(filter.id)}
          className="relative h-10 shrink-0 cursor-pointer rounded-pill border border-(--figma-stat-border) px-6 text-[13px] tracking-[1px] whitespace-nowrap text-ink uppercase transition-[color,border-color] duration-300 hover:border-ink aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white group-data-[ready]/filters:aria-pressed:bg-transparent motion-reduce:transition-none"
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
