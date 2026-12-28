// Leave room for the card shadow as the clip opens and hands back to normal CSS.
const closed = "inset(100% -32px 0 -32px)";
const open = "inset(-32px)";
const easing = "cubic-bezier(0.23, 1, 0.32, 1)";
const photoEasing = "cubic-bezier(0.77, 0, 0.175, 1)";

export function observeClipReveal(root: ParentNode, seen: WeakSet<Element>) {
  if (typeof Element.prototype.animate !== "function" || !CSS.supports("clip-path", closed)) return;

  const surfaces = [...root.querySelectorAll<HTMLElement>("[data-clip-reveal]")]
    .filter((surface) => !seen.has(surface));
  if (!surfaces.length) return;

  const triggers = new Map<HTMLElement, HTMLElement>();
  const pending = new Map<HTMLElement, string>();
  const active = new Set<Animation>();
  let disposed = false;

  function restore(surface: HTMLElement) {
    const previous = pending.get(surface);
    if (previous === undefined) return;
    surface.style.clipPath = previous;
    pending.delete(surface);
  }

  const observer = new IntersectionObserver((entries) => {
    let delay = 0;
    for (const entry of entries) {
      const trigger = entry.target;
      if (disposed || !entry.isIntersecting || !(trigger instanceof HTMLElement)) continue;
      const target = triggers.get(trigger);
      if (!target || seen.has(target)) continue;

      seen.add(target);
      observer.unobserve(trigger);
      triggers.delete(trigger);
      const stagger = delay;
      delay += target.dataset.clipReveal === "zoom" ? 140 : 85;
      // `data-clip-reveal="zoom"` (photos): the image also settles from a slight zoom while the clip opens.
      const zoom = target.dataset.clipReveal === "zoom";
      const play = () => {
        if (disposed) return;
        // Photos use an even ease-in-out so the edge visibly travels up the frame instead of snapping open.
        const animations = [target.animate([
          { clipPath: closed },
          { clipPath: open },
        ], {
          duration: zoom ? 1400 : 1050,
          delay: stagger,
          easing: zoom ? photoEasing : easing,
          fill: "backwards",
        })];
        const photo = zoom ? target.querySelector("img") : null;
        if (photo) {
          animations.push(photo.animate([
            { transform: "scale(1.12)" },
            { transform: "scale(1)" },
          ], { duration: 1800, delay: stagger, easing, fill: "backwards" }));
        }
        restore(target);
        for (const animation of animations) {
          active.add(animation);
          void animation.finished.then(() => active.delete(animation), () => active.delete(animation));
        }
      };

      const image = target.querySelector("img");
      if (image && !image.complete) {
        image.loading = "eager";
        void image.decode().then(play, () => restore(target));
      } else {
        play();
      }
    }
  }, { rootMargin: "0px 0px 24px" });

  // Batch the two geometry reads before clipping, including on a restored scroll position.
  const frame = window.requestAnimationFrame(() => {
    const viewportBottom = window.innerHeight;
    const upcoming = surfaces.filter((surface) => surface.getBoundingClientRect().top >= viewportBottom);
    for (const surface of upcoming) {
      const trigger = surface.parentElement;
      if (!trigger) continue;
      // The layout slot stays observable while the card surface is clipped.
      triggers.set(trigger, surface);
      pending.set(surface, surface.style.clipPath);
      // Hand the surface from the CSS load intro (globals.css) to the scroll trigger.
      surface.style.animation = "none";
      const photo = surface.querySelector("img");
      if (photo) photo.style.animation = "none";
      surface.style.clipPath = closed;
      observer.observe(trigger);
    }
  });

  return () => {
    disposed = true;
    window.cancelAnimationFrame(frame);
    observer.disconnect();
    for (const animation of active) animation.cancel();
    pending.forEach((_, surface) => restore(surface));
  };
}
