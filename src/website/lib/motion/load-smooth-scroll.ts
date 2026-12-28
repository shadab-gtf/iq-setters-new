// Same query as the desktop enhancements in useHomeScrollEnhancements.
const smoothScrollQuery = "(min-width: 65.625rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

let request: Promise<typeof import("@/website/lib/motion/enhance-scroll")> | undefined;

/** One shared download of Lenis + GSAP. Failed requests are forgotten so a later call can retry. */
export function loadSmoothScroll() {
  request ??= import("@/website/lib/motion/enhance-scroll").catch((error: unknown) => {
    request = undefined;
    throw error;
  });
  return request;
}

/**
 * Starts the download while the page is still hydrating, instead of after it, so smooth scrolling is
 * ready sooner after a hard refresh. Touch and small screens keep native scrolling and never download it.
 */
export function preloadSmoothScroll() {
  if (typeof window === "undefined" || !window.matchMedia(smoothScrollQuery).matches) return;
  void loadSmoothScroll().catch(() => undefined);
}
