const wordStagger = 50;
const revealEasing = "cubic-bezier(0.22, 0.1, 0.12, 1)";
const headingMotion = { distance: 22, blur: 8, duration: 900 };
const eyebrowMotion = { distance: 14, blur: 5, duration: 650 };
const copyMotion = { distance: 12, blur: 3, duration: 550 };

interface TextRevealOptions {
  bottomInset?: number;
  groupStagger?: number;
}

export function observeTextReveal(
  seen: WeakSet<Element>,
  root: ParentNode = document,
  { bottomInset, groupStagger = 0 }: TextRevealOptions = {},
) {
  if (typeof Element.prototype.animate !== "function") return;

  const [navigation] = performance.getEntriesByType("navigation");
  const restoring = navigation && "type" in navigation && (navigation.type === "reload" || navigation.type === "back_forward");
  const initialScroll = window.scrollY;
  const skipVisible = initialScroll === 0 || window.location.hash || restoring;
  let viewportHeight = window.innerHeight;
  const groups = [...root.querySelectorAll<HTMLElement>("[data-text-reveal-group]")]
    .filter((group) => !seen.has(group));
  if (!groups.length) return;

  const pendingOpacity = new Map<HTMLElement, string>();
  const active = new Map<HTMLElement, () => void>();
  const targets = new Map<HTMLElement, HTMLElement[]>();
  const initialized = new WeakSet<HTMLElement>();
  let disposed = false;

  function getRevealTargets(group: HTMLElement) {
    return group.matches("[data-text-reveal]")
      ? [group]
      : Array.from(group.querySelectorAll<HTMLElement>("[data-text-reveal]"));
  }

  function hidePendingText(group: HTMLElement) {
    const text = getRevealTargets(group);
    for (const element of text) {
      pendingOpacity.set(element, element.style.opacity);
      // Hand the text from the CSS load intro (globals.css) to the scroll trigger.
      element.style.animation = "none";
      element.querySelectorAll<HTMLElement>("[data-text-reveal-word]").forEach((word) => { word.style.animation = "none"; });
      element.style.opacity = "0";
    }
    targets.set(group, text);
  }

  function restoreOpacity(element: HTMLElement) {
    const opacity = pendingOpacity.get(element);
    if (opacity === undefined) return;
    element.style.opacity = opacity;
    pendingOpacity.delete(element);
  }

  function reveal(group: HTMLElement, visible: HTMLElement[], delay: number) {
    const text = targets.get(group) ?? getRevealTargets(group);
    targets.delete(group);
    visible.push(...text);
    if (text.some((element) => element.matches(":target"))) return;

    const animations: Animation[] = [];
    let position = delay;

    for (const element of text) {
      const words = [...element.querySelectorAll<HTMLElement>("[data-text-reveal-word]")];
      const units = words.length ? words : [element];
      const kind = element.dataset.textReveal;
      const motion = kind === "heading" ? headingMotion : kind === "eyebrow" ? eyebrowMotion : copyMotion;
      const movement = [
        { opacity: 0, transform: `translate3d(0, ${motion.distance}px, 0)` },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ];
      const blur = [{ filter: `blur(${motion.blur}px)` }, { filter: "blur(0px)" }];
      if (words.length) {
        units.forEach((unit, index) => {
          animations.push(unit.animate(movement, {
            duration: motion.duration,
            delay: position + index * wordStagger,
            easing: revealEasing,
            fill: "both",
          }));
        });

        // Keep the same word stagger while painting one blur layer per text element instead of per word.
        animations.push(element.animate(blur, {
          duration: motion.duration + Math.min(Math.max(units.length - 1, 0) * wordStagger, 180),
          delay: position,
          easing: revealEasing,
          fill: "both",
        }));
      } else {
        animations.push(element.animate(movement.map((frame, index) => ({ ...frame, ...blur[index] })), {
          duration: motion.duration,
          delay: position,
          easing: revealEasing,
          fill: "both",
        }));
      }
      position += Math.min(units.length * wordStagger, 180);
    }

    function finish() {
      if (!active.delete(group)) return;
      for (const animation of animations) animation.cancel();
    }

    active.set(group, finish);
    void Promise.allSettled(animations.map((animation) => animation.finished)).then(finish);
  }

  function observeGroups() {
    const inset = bottomInset ?? Math.round(viewportHeight * 0.05);
    const observer = new IntersectionObserver((entries, currentObserver) => {
      if (disposed) return;
      const atInitialScroll = window.scrollY === initialScroll;
      const visible: HTMLElement[] = [];
      let delay = 0;
      for (const { boundingClientRect: bounds, isIntersecting, target } of entries) {
        if (!(target instanceof HTMLElement) || seen.has(target)) continue;
        if (!initialized.has(target)) {
          initialized.add(target);
          // The observer already measured layout, so there's no synchronous geometry read on mount.
          if (skipVisible && atInitialScroll && bounds.top < viewportHeight && bounds.bottom > 0) {
            seen.add(target);
            currentObserver.unobserve(target);
            continue;
          }
          if (bounds.top >= viewportHeight) hidePendingText(target);
        }
        if (!isIntersecting) continue;
        seen.add(target);
        currentObserver.unobserve(target);
        reveal(target, visible, delay);
        delay = Math.min(delay + groupStagger, 120);
      }
      visible.forEach(restoreOpacity);
    }, { rootMargin: `0px 0px -${inset}px 0px` });

    for (const group of groups) if (!seen.has(group)) observer.observe(group);
    return observer;
  }

  let observer = observeGroups();

  function showFocusedText(event: Event) {
    const group = event.target instanceof Element ? event.target.closest("[data-text-reveal-group]") : null;
    if (!(group instanceof HTMLElement) || !root.contains(group)) return;
    if (!seen.has(group)) {
      seen.add(group);
      observer.unobserve(group);
      targets.get(group)?.forEach(restoreOpacity);
      targets.delete(group);
    }
    active.get(group)?.();
  }

  function handleResize() {
    if (viewportHeight === window.innerHeight) return;
    viewportHeight = window.innerHeight;
    observer.disconnect();
    observer = observeGroups();
  }

  window.addEventListener("resize", handleResize);
  root.addEventListener("focusin", showFocusedText);
  return () => {
    disposed = true;
    window.removeEventListener("resize", handleResize);
    root.removeEventListener("focusin", showFocusedText);
    observer.disconnect();
    for (const finish of active.values()) finish();
    pendingOpacity.forEach((_, target) => restoreOpacity(target));
  };
}
