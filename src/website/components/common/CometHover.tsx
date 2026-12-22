"use client";

import { useCometHover } from "@/website/hooks/useCometHover";

export function CometHover() {
  const { overlayRef, glareRef } = useCometHover();

  return (
    <span ref={overlayRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] opacity-0 mix-blend-overlay">
      <span ref={glareRef} className="absolute top-0 left-0 [background:radial-gradient(circle_closest-side,rgb(255_255_255/0.9)_10%,rgb(255_255_255/0.75)_20%,transparent_80%)]" />
    </span>
  );
}
