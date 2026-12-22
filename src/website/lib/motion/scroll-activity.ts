import type { ScrollActivity } from "@/website/types/motion";

const settleDelay = 140;

export function observeScrollActivity(): ScrollActivity {
  const listeners = new Set<(scrolling: boolean) => void>();
  let lastActivity = -Infinity;
  let timer: number | undefined;

  function notify(scrolling: boolean) {
    for (const listener of listeners) listener(scrolling);
  }

  function settle() {
    const remaining = settleDelay - (performance.now() - lastActivity);
    if (remaining > 0) {
      timer = window.setTimeout(settle, remaining);
      return;
    }

    timer = undefined;
    notify(false);
  }

  function onScroll() {
    lastActivity = performance.now();
    if (timer !== undefined) return;

    timer = window.setTimeout(settle, settleDelay);
    notify(true);
  }

  function onWheel(event: WheelEvent) {
    if (!event.ctrlKey && event.deltaY !== 0) onScroll();
  }

  window.addEventListener("wheel", onWheel, { capture: true, passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  if (window.scrollY > 0) onScroll();

  return {
    get isScrolling() {
      return timer !== undefined;
    },
    subscribe(listener: (scrolling: boolean) => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    dispose() {
      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      listeners.clear();
    },
  };
}
