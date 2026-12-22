import Lenis from "lenis";
import { isSamePageAnchor } from "@/website/utils/isSamePageAnchor";

const pageScrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

export function enhanceScroll() {
  const lenis = new Lenis({
    autoRaf: true,
    virtualScroll({ deltaX, deltaY, event }) {
      if (event.type !== "wheel" || event.ctrlKey || event.defaultPrevented || lenis.isScrolling !== "smooth") return true;
      if (Math.abs(deltaY) < 1 || Math.abs(deltaY) <= Math.abs(deltaX)) return true;

      const pending = lenis.targetScroll - lenis.animatedScroll;
      if (Math.abs(pending) < 1 || Math.sign(pending) === Math.sign(deltaY)) return true;
      const nested = event.composedPath().some((node) => node instanceof HTMLElement &&
        node.matches("[data-lenis-prevent], [data-lenis-prevent-vertical], [data-lenis-prevent-wheel]"));
      if (!nested) lenis.reset();
      return true;
    },
  });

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
    window.removeEventListener("click", releaseAnchorScroll);
    window.removeEventListener("input", releaseScrollbarScroll, true);
    window.removeEventListener("keydown", releaseKeyboardScroll);
    lenis.destroy();
  };
}
