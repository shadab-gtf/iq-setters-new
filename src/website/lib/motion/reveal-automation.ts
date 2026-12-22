const revealEasing = "cubic-bezier(0.23, 1, 0.32, 1)";
const lookahead = 48;
const entryBand = 12;

export function observeAutomationReveal() {
  const showcase = document.querySelector("[data-automation-showcase]");
  const phone = showcase?.querySelector<HTMLElement>("[data-automation-phone]");
  const artwork = phone?.querySelector("img");
  if (!showcase || !phone || !artwork) return;

  if (CSS.supports("view-timeline-name: --automation-showcase") && CSS.supports("animation-timeline: --automation-showcase") &&
    CSS.supports("animation-range: entry-crossing -55% entry-crossing 30%")) {
    // Decode the lazy image ahead of the first frame that brings it onscreen.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void artwork.decode().catch(() => undefined);
    }, { rootMargin: "0px 0px 360px" });
    observer.observe(showcase);
    return () => observer.disconnect();
  }

  if (typeof artwork.animate !== "function") return;

  const cards = [...showcase.querySelectorAll<HTMLElement>("[data-automation-card]")];
  const unseen = new Set<Element>([phone, ...cards]);
  const animations = new Set<Animation>();
  let phoneStartedAt = -Infinity;

  function play(element: HTMLElement, keyframes: Keyframe[], duration: number, delay = 0) {
    const animation = element.animate(keyframes, { duration, delay, easing: revealEasing, fill: "backwards" });
    animations.add(animation);
    animation.onfinish = () => { animations.delete(animation); };
  }

  const observer = new IntersectionObserver((entries) => {
    const approaching = entries.filter(({ isIntersecting, target, boundingClientRect: bounds, rootBounds }) => {
      const initialObservation = unseen.delete(target);
      if (!isIntersecting) return false;
      observer.unobserve(target);

      // Avoid rewinding a reveal after scroll restoration or a jump into view.
      const viewportTop = (rootBounds?.top ?? -lookahead) + lookahead;
      const viewportBottom = (rootBounds?.bottom ?? window.innerHeight + lookahead) - lookahead;
      const visibleHeight = Math.min(bounds.bottom, viewportBottom) - Math.max(bounds.top, viewportTop);
      return visibleHeight <= (initialObservation ? 0 : entryBand);
    });
    const phoneBounds = approaching.some(({ target }) => target !== phone)
      ? entries.find(({ target }) => target === phone)?.boundingClientRect ?? phone.getBoundingClientRect()
      : undefined;

    for (const { target, boundingClientRect: bounds } of approaching) {
      if (target === phone) {
        phoneStartedAt = performance.now();
        play(artwork, [
          { transform: "translate3d(0, 72px, 0)", opacity: 0.4 },
          { transform: "translate3d(0, 0, 0)", opacity: 1 },
        ], 620);
        continue;
      }

      if (!phoneBounds || !(target instanceof HTMLElement)) continue;
      const fromX = phoneBounds.left + phoneBounds.width / 2 - (bounds.left + bounds.width / 2);
      const fromY = phoneBounds.top + phoneBounds.height / 2 - (bounds.top + bounds.height / 2);
      const direction = Math.sign(fromX);
      const x = direction * Math.min(Math.abs(fromX) * 0.7, 300);
      const y = Math.max(-56, Math.min(56, fromY * 0.34));
      const stagger = (cards.findIndex((item) => item === target) % 2) * 75;
      const delay = Math.max(0, 165 - (performance.now() - phoneStartedAt)) + stagger;

      // Move the wrapper so the article keeps its resting tilt through the last frame.
      play(target, [
        { transform: `translate3d(${x}px, ${y}px, 0) rotateX(15deg) rotateY(${direction * 30}deg) rotateZ(${direction * 9}deg) scale(0.95)`, opacity: 0 },
        { transform: "none", opacity: 1 },
      ], 590, delay);
    }
  }, { rootMargin: `${lookahead}px 0px` });

  observer.observe(phone);
  for (const card of cards) observer.observe(card);

  return () => {
    observer.disconnect();
    for (const animation of animations) animation.cancel();
  };
}
