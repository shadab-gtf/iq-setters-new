"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function JourneyStageList({ children, className }: { children: ReactNode; className: string }) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const stages = [...list.querySelectorAll<HTMLElement>(":scope > li")];
    const firstWrapper = stages[0]?.firstElementChild;
    if (!firstWrapper) return;

    let active = 0;
    let starts: number[] = [];
    let disposed = false;

    function update() {
      const scrollPosition = window.scrollY;
      const next = Math.max(0, starts.findLastIndex((start) => scrollPosition >= start));
      if (active === next) return;

      stages[active].removeAttribute("aria-current");
      stages[next].setAttribute("aria-current", "step");
      active = next;
    }

    function measure() {
      const scrollPosition = window.scrollY;
      const tops = stages.map((stage) => stage.getBoundingClientRect().top + scrollPosition);
      const sticky = firstWrapper && getComputedStyle(firstWrapper).position === "sticky";

      if (sticky) {
        starts = stages.map((stage, index) => tops[index] + Number.parseFloat(getComputedStyle(stage).paddingTop));
      } else {
        const readingLine = window.innerHeight * 0.55;
        starts = tops.map((top, index) => {
          const rowStart = tops.indexOf(top);
          const rowEnd = tops.findIndex((nextTop, nextIndex) => nextIndex > index && nextTop > top);
          const rowEndIndex = rowEnd === -1 ? stages.length : rowEnd;
          const rowEndTop = tops[rowEndIndex] ?? top + stages[index].offsetHeight;

          // Split a shared row's scroll interval among its cards in reading order.
          return top - readingLine + (rowEndTop - top) * (index - rowStart) / (rowEndIndex - rowStart);
        });
      }

      update();
    }

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(list);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pageshow", measure);
    void document.fonts.ready.then(() => { if (!disposed) measure(); });

    return () => {
      disposed = true;
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pageshow", measure);

      stages[active].removeAttribute("aria-current");
      stages[0].setAttribute("aria-current", "step");
    };
  }, []);

  return <ol ref={listRef} className={className}>{children}</ol>;
}
