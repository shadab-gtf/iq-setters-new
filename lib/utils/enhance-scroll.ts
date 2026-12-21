import Lenis from "lenis";

export function enhanceScroll() {
  const lenis = new Lenis({ lerp: 0.10, autoRaf: true });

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

  window.addEventListener("click", releaseAnchorScroll);
  window.addEventListener("input", releaseScrollbarScroll, true);

  return () => {
    window.removeEventListener("click", releaseAnchorScroll);
    window.removeEventListener("input", releaseScrollbarScroll, true);
    lenis.destroy();
  };
}
