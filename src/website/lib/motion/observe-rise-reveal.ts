const distance = 28;
const duration = 900;
const stagger = 90;
const maxStagger = 360;
const easing = "cubic-bezier(0.22, 1, 0.36, 1)";
// [data-rise-item] children (checklist rows) follow their card in one at a time.
const itemLead = 220;
const itemStagger = 70;
const itemDuration = 560;
const itemDistance = 10;
// `data-rise-reveal="line"`: a rule that draws from its left end instead of rising.
const lineDuration = 1100;

/**
 * Fades `[data-rise-reveal]` elements up into place as they enter the viewport.
 * Only elements still below the fold on setup are hidden, so nothing visible on load (or on a restored
 * scroll position) flashes, and the first paint, LCP and layout are untouched. Opacity and transform only.
 * Any `[data-rise-item]` inside a revealed element then fades in one by one, after the element itself.
 * `[data-rise-reveal="line"]` draws across from the left instead.
 */
/** Below-the-fold elements of the first section must not play the CSS load intro (see globals.css). */
function cancelIntro(element: HTMLElement) {
  element.style.animation = "none";
  element.querySelectorAll<HTMLElement>("[data-rise-item]").forEach((item) => { item.style.animation = "none"; });
}

export function observeRiseReveal(root: ParentNode, seen: WeakSet<Element>) {
  if (typeof Element.prototype.animate !== "function") return;

  const elements = [...root.querySelectorAll<HTMLElement>("[data-rise-reveal]")].filter((element) => !seen.has(element));
  if (!elements.length) return;

  const pending = new Map<HTMLElement, string>();
  const active = new Set<Animation>();
  let disposed = false;

  function restore(element: HTMLElement) {
    const opacity = pending.get(element);
    if (opacity === undefined) return;
    element.style.opacity = opacity;
    pending.delete(element);
  }

  const observer = new IntersectionObserver((entries) => {
    let delay = 0;
    for (const entry of entries) {
      const element = entry.target;
      if (disposed || !entry.isIntersecting || !(element instanceof HTMLElement) || seen.has(element)) continue;

      seen.add(element);
      observer.unobserve(element);
      const line = element.dataset.riseReveal === "line";
      const animation = line
        ? element.animate([
          { opacity: 1, transform: "scaleX(0)" },
          { opacity: 1, transform: "scaleX(1)" },
        ], { duration: lineDuration, delay, easing, fill: "backwards" })
        : element.animate([
          { opacity: 0, transform: `translate3d(0, ${distance}px, 0)` },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ], { duration, delay, easing, fill: "backwards" });
      active.add(animation);
      element.querySelectorAll("[data-rise-item]").forEach((item, index) => {
        // "backwards" holds the first frame through the delay, so rows stay hidden until their turn.
        const row = item.animate([
          { opacity: 0, transform: `translate3d(0, ${itemDistance}px, 0)` },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ], { duration: itemDuration, delay: delay + itemLead + index * itemStagger, easing, fill: "backwards" });
        active.add(row);
        void row.finished.then(() => active.delete(row), () => active.delete(row));
      });
      delay = Math.min(delay + stagger, maxStagger);
      restore(element);
      void animation.finished.then(() => active.delete(animation), () => active.delete(animation));
    }
  }, { rootMargin: "0px 0px -6% 0px" });

  // One batched geometry read before hiding, in the frame after hydration.
  const frame = window.requestAnimationFrame(() => {
    const viewportBottom = window.innerHeight;
    for (const element of elements) {
      if (element.getBoundingClientRect().top < viewportBottom) {
        seen.add(element);
        continue;
      }
      pending.set(element, element.style.opacity);
      cancelIntro(element);
      element.style.opacity = "0";
      observer.observe(element);
    }
  });

  // Keyboard users must never land on an invisible element.
  function showFocused(event: Event) {
    const element = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-rise-reveal]") : null;
    if (!element || !pending.has(element)) return;
    seen.add(element);
    observer.unobserve(element);
    restore(element);
  }

  root.addEventListener("focusin", showFocused);
  return () => {
    disposed = true;
    window.cancelAnimationFrame(frame);
    root.removeEventListener("focusin", showFocused);
    observer.disconnect();
    for (const animation of active) animation.cancel();
    pending.forEach((_, element) => restore(element));
  };
}
