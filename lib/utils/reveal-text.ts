import type { ScrollActivity } from "@/lib/utils/scroll-activity";

export function observeTextReveal(seen: WeakSet<Element>, activity: ScrollActivity) {
  const groups = [...document.querySelectorAll<HTMLElement>("[data-text-reveal-group]")];
  const [navigation] = performance.getEntriesByType("navigation");
  const restoring = navigation && "type" in navigation && (navigation.type === "reload" || navigation.type === "back_forward");
  if (window.scrollY === 0 || window.location.hash || restoring) {
    for (const group of groups) {
      const { top, bottom } = group.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) seen.add(group);
    }
  }

  const pending = groups.filter((group) => !seen.has(group));
  if (!pending.length) return;

  let cancelled = false;
  let stopAnimation: (() => void) | undefined;
  const unsubscribe = activity.subscribe(loadOnScroll);

  function loadOnScroll(scrolling: boolean) {
    if (!scrolling) return;
    unsubscribe();
    // Let the server-rendered hero paint and enter before loading the scroll effects.
    void Promise.all([import("@/lib/utils/animate-section-text"), document.fonts.ready])
      .then(([{ animateSectionText }]) => {
        if (!cancelled) stopAnimation = animateSectionText(pending, seen);
      })
      .catch(() => undefined);
  }

  if (activity.isScrolling) loadOnScroll(true);

  return () => {
    cancelled = true;
    unsubscribe();
    stopAnimation?.();
  };
}
