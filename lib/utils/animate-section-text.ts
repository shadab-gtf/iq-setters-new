import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const lineStagger = 0.1;
const lineMotion = { duration: 0.8, ease: "power1.inOut" };

function splitLines(target: HTMLElement) {
  const width = target.offsetWidth;
  const height = target.offsetHeight;
  const split = SplitText.create(target, { type: "lines", mask: "lines", tag: "span", aria: "none", reduceWhiteSpace: false });

  if (!split.lines.length || width !== target.offsetWidth || height !== target.offsetHeight) {
    split.revert();
    return;
  }

  for (const mask of split.masks) mask.classList.add("[overflow-clip-margin:0.18em]");
  return split;
}

export function animateSectionText(groups: HTMLElement[], seen: WeakSet<Element>) {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const pendingOpacity = new Map<HTMLElement, string>();
  const active = new Set<() => void>();
  const targets = new Map(groups.map((group) => [group, [...group.querySelectorAll<HTMLElement>("[data-text-reveal]")]]));
  const offscreen = groups.filter((group) => group.getBoundingClientRect().top >= window.innerHeight);
  const faq = document.getElementById("faq");
  let refreshTimer: number | undefined;
  let disposed = false;

  function restoreOpacity(target: HTMLElement) {
    const opacity = pendingOpacity.get(target);
    if (opacity === undefined) return;
    target.style.opacity = opacity;
    pendingOpacity.delete(target);
  }

  function reveal(batch: Element[], triggers: ScrollTrigger[]) {
    if (disposed) return;
    let delay = 0;

    batch.forEach((group, index) => {
      if (!(group instanceof HTMLElement) || seen.has(group)) return;
      const { top, bottom } = group.getBoundingClientRect();
      if (top >= window.innerHeight || bottom <= 0) return;

      seen.add(group);
      triggers[index]?.kill();

      const text = targets.get(group) ?? [];
      if (text.some((target) => target.matches(":target"))) {
        text.forEach(restoreOpacity);
        return;
      }

      const timeline = gsap.timeline({ paused: true, delay });
      const splits: SplitText[] = [];
      let position = 0;

      for (const target of text) {
        const split = splitLines(target);
        if (split) {
          splits.push(split);
          timeline.fromTo(split.lines, { yPercent: 200, opacity: 0 }, {
            ...lineMotion, yPercent: 0, opacity: 1, stagger: lineStagger,
          }, position);
          position += split.lines.length * lineStagger;
        } else {
          timeline.fromTo(target, { clipPath: "inset(100% 0 0 0)", y: 20 }, {
            ...lineMotion, clipPath: "inset(0% 0 0 0)", y: 0,
          }, position);
          position += lineStagger;
        }
      }

      function finish() {
        if (!active.delete(finish)) return;
        timeline.revert();
        for (const split of splits) split.revert();
      }

      active.add(finish);
      text.forEach(restoreOpacity);
      timeline.eventCallback("onComplete", finish).play();
      delay += 0.3;
    });
  }

  const triggers = ScrollTrigger.batch(groups, {
    start: "top 95%",
    end: "bottom top",
    onEnter: reveal,
    onEnterBack: reveal,
  });

  for (const group of offscreen) {
    for (const target of targets.get(group) ?? []) {
      pendingOpacity.set(target, target.style.opacity);
      target.style.opacity = "0";
    }
  }

  function restoreActiveText() {
    for (const finish of active) finish();
  }

  function refreshAfterDisclosure() {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(true), 320);
  }

  window.addEventListener("resize", restoreActiveText);
  faq?.addEventListener("toggle", refreshAfterDisclosure, true);

  return () => {
    disposed = true;
    window.clearTimeout(refreshTimer);
    window.removeEventListener("resize", restoreActiveText);
    faq?.removeEventListener("toggle", refreshAfterDisclosure, true);
    for (const trigger of triggers) trigger.kill();
    restoreActiveText();
    pendingOpacity.forEach((_, target) => restoreOpacity(target));
  };
}
