import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { isSamePageAnchor } from "@/website/utils/isSamePageAnchor";

const pageScrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

export function enhanceScroll() {
  gsap.registerPlugin(ScrollTrigger);
  // Keep Lenis and ScrollTrigger on the same elapsed-time clock after a busy frame.
  gsap.ticker.lagSmoothing(0);

  const lenis = new Lenis({
    autoRaf: false,
    // A slightly quicker response avoids the catch-up feeling on wheel reversals.
    lerp: 0.085,
    wheelMultiplier: 0.9,
  });
  const onLenisScroll = () => ScrollTrigger.update();
  const onGsapTick = (time: number) => lenis.raf(time * 1000);

  lenis.on("scroll", onLenisScroll);
  gsap.ticker.add(onGsapTick);

  function releaseAnchorScroll(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest("a[href]:not([target])") : null;
    if (link instanceof HTMLAnchorElement && isSamePageAnchor(link, window.location)) {
      lenis.reset();
    }
  }

  function releaseScrollbarScroll(event: Event) {
    if (event.target instanceof HTMLInputElement && event.target.hasAttribute("data-page-scrollbar-control")) {
      lenis.reset();
    }
  }

  function releaseKeyboardScroll(event: KeyboardEvent) {
    if (event.defaultPrevented || lenis.isScrolling !== "smooth" || !pageScrollKeys.has(event.key)) return;
    if (event.target instanceof HTMLElement) {
      if (event.target.isContentEditable || event.target.closest("input, select, textarea")) return;
      if (event.key === " " && event.target.closest("button, summary")) return;
    }

    lenis.reset();
  }

  window.addEventListener("click", releaseAnchorScroll);
  window.addEventListener("input", releaseScrollbarScroll, true);
  window.addEventListener("keydown", releaseKeyboardScroll);

  return () => {
    gsap.ticker.remove(onGsapTick);
    lenis.off("scroll", onLenisScroll);
    window.removeEventListener("click", releaseAnchorScroll);
    window.removeEventListener("input", releaseScrollbarScroll, true);
    window.removeEventListener("keydown", releaseKeyboardScroll);
    lenis.destroy();
  };
}
