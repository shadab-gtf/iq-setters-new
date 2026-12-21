const wordStagger = 50;
const revealEasing = "cubic-bezier(0.22, 0.1, 0.12, 1)";
const headingMotion = { distance: 22, blur: 8, duration: 900 };
const eyebrowMotion = { distance: 14, blur: 5, duration: 650 };
const copyMotion = { distance: 12, blur: 3, duration: 550 };

export function observeTextReveal(seen: WeakSet<Element>) {
  if (typeof Element.prototype.animate !== "function") return;

  const [navigation] = performance.getEntriesByType("navigation");
  const restoring = navigation && "type" in navigation && (navigation.type === "reload" || navigation.type === "back_forward");
  const skipVisible = window.scrollY === 0 || window.location.hash || restoring;
  let viewportHeight = window.innerHeight;
  const groups = [...document.querySelectorAll<HTMLElement>("[data-text-reveal-group]")]
    .filter((group) => !seen.has(group))
    .map((group) => ({ group, bounds: group.getBoundingClientRect() }));
  const pendingOpacity = new Map<HTMLElement, string>();
  const active = new Set<() => void>();
  const targets = new Map<HTMLElement, { element: HTMLElement; units: HTMLElement[] }[]>();
  let disposed = false;

  for (const { group, bounds } of groups) {
    if (skipVisible && bounds.top < viewportHeight && bounds.bottom > 0) {
      seen.add(group);
      continue;
    }

    const text = Array.from(group.querySelectorAll<HTMLElement>("[data-text-reveal]"), (element) => {
      const words = [...element.querySelectorAll<HTMLElement>("[data-text-reveal-word]")];
      if (bounds.top >= viewportHeight) {
        pendingOpacity.set(element, element.style.opacity);
        element.style.opacity = "0";
      }
      return { element, units: words.length ? words : [element] };
    });
    if (text.length) targets.set(group, text);
  }

  if (!targets.size) return;

  function restoreOpacity(element: HTMLElement) {
    const opacity = pendingOpacity.get(element);
    if (opacity === undefined) return;
    element.style.opacity = opacity;
    pendingOpacity.delete(element);
  }

  function reveal(group: HTMLElement, visible: HTMLElement[]) {
    const text = targets.get(group) ?? [];
    for (const { element } of text) visible.push(element);
    if (text.some(({ element }) => element.matches(":target"))) return;

    const animations: Animation[] = [];
    const isAutomationCard = group.closest("[data-automation-card]") !== null;
    let position = 0;

    for (const { element, units } of text) {
      const kind = element.dataset.textReveal;
      const motion = kind === "heading" ? headingMotion : kind === "eyebrow" ? eyebrowMotion : copyMotion;
      const movement = [
        { opacity: 0, transform: `translate3d(0, ${motion.distance}px, 0)` },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ];
      const blur = [{ filter: `blur(${motion.blur}px)` }, { filter: "blur(0px)" }];
      const keyframes = isAutomationCard ? movement : movement.map((frame, index) => ({ ...frame, ...blur[index] }));

      units.forEach((unit, index) => {
        const timing = {
          duration: motion.duration,
          delay: position + index * wordStagger,
          easing: revealEasing,
        };
        animations.push(unit.animate(keyframes, { ...timing, fill: "both" }));
        if (isAutomationCard) {
          // Let Chrome composite movement and opacity independently of the blur paint.
          animations.push(unit.animate(blur, timing));
        }
      });
      position += Math.min(units.length * wordStagger, 180);
    }

    function finish() {
      if (!active.delete(finish)) return;
      for (const animation of animations) animation.cancel();
    }

    active.add(finish);
    void Promise.allSettled(animations.map((animation) => animation.finished)).then(finish);
  }

  function observeGroups() {
    const bottomInset = Math.round(viewportHeight * 0.05);
    const observer = new IntersectionObserver((entries, currentObserver) => {
      if (disposed) return;
      const visible: HTMLElement[] = [];
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement) || seen.has(target)) continue;
        seen.add(target);
        currentObserver.unobserve(target);
        reveal(target, visible);
      }
      visible.forEach(restoreOpacity);
    }, { rootMargin: `0px 0px -${bottomInset}px 0px` });

    for (const group of targets.keys()) if (!seen.has(group)) observer.observe(group);
    return observer;
  }

  let observer = observeGroups();

  function handleResize() {
    if (viewportHeight === window.innerHeight) return;
    viewportHeight = window.innerHeight;
    observer.disconnect();
    observer = observeGroups();
  }

  window.addEventListener("resize", handleResize);
  return () => {
    disposed = true;
    window.removeEventListener("resize", handleResize);
    observer.disconnect();
    for (const finish of active) finish();
    pendingOpacity.forEach((_, target) => restoreOpacity(target));
  };
}
