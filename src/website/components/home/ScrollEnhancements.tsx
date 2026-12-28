"use client";

import { useHomeScrollEnhancements } from "@/website/hooks/useHomeScrollEnhancements";
import { preloadSmoothScroll } from "@/website/lib/motion/load-smooth-scroll";

// Runs when this chunk is evaluated, before hydration finishes; a no-op on the server, touch and small screens.
preloadSmoothScroll();

export function ScrollEnhancements() {
  useHomeScrollEnhancements();
  return null;
}
