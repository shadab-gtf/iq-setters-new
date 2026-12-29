"use client";

import { useEffect } from "react";

/**
 * Plays the partner cards' clips: arms every stage once motion is allowed, runs each only while at least 40%
 * of it is on screen, and points the hover zoom at the pointer (one rAF write per frame, CSS does the easing).
 */
export function PartnerMotion({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stages = [...section.querySelectorAll<HTMLElement>("[data-partner-stage]")];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) (entry.target as HTMLElement).toggleAttribute("data-playing", entry.isIntersecting);
      },
      { threshold: 0.4 },
    );

    const cleanups = stages.map((stage) => {
      stage.setAttribute("data-armed", "");
      observer.observe(stage);
      const card = stage.closest("li") ?? stage;
      let frame = 0;
      const move = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const box = stage.getBoundingClientRect();
          const x = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1);
          const y = Math.min(Math.max((event.clientY - box.top) / box.height, 0), 1);
          stage.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
          stage.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);
        });
      };
      card.addEventListener("pointermove", move, { passive: true });
      return () => {
        cancelAnimationFrame(frame);
        card.removeEventListener("pointermove", move);
      };
    });

    return () => {
      observer.disconnect();
      for (const cleanup of cleanups) cleanup();
    };
  }, [sectionId]);

  return null;
}
