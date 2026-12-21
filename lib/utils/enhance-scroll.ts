import Lenis from "lenis";

const pageScrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

export function enhanceScroll() {
  const lenis = new Lenis({ autoRaf: true });

  function releaseAnchorScroll(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.target instanceof Element && event.target.closest('a[href^="#"]:not([target])')) {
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
