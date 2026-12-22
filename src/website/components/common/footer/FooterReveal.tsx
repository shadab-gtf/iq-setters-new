"use client";

import { useEffect } from "react";
import { observeTextReveal } from "@/website/lib/motion/animate-section-text";

export function FooterReveal() {
  useEffect(() => {
    const footer = document.querySelector("[data-website-footer]");
    if (!footer) return;

    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const seen = new WeakSet<Element>();
    let stop: (() => void) | undefined;

    const configure = () => {
      stop?.();
      stop = preference.matches ? observeTextReveal(seen, footer, { bottomInset: 24, groupStagger: 35 }) : undefined;
    };

    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      stop?.();
    };
  }, []);

  return null;
}
