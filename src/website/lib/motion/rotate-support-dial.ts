import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function rotateSupportDial(technology: HTMLElement, support: HTMLElement) {
  const dial = support.querySelector("[data-support-dial]");
  if (!dial) return;

  gsap.registerPlugin(ScrollTrigger);

  const context = gsap.context(() => {
    gsap.to(dial, {
      rotation: 360,
      ease: "none",
      scrollTrigger: {
        trigger: technology,
        start: "center top",
        endTrigger: support,
        end: "clamp(bottom top)",
        // Lenis already smooths page scroll; follow its position directly to avoid stacked lag.
        scrub: true,
      },
    });
  }, support);

  return () => context.revert();
}
