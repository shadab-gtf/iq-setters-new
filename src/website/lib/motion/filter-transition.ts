/**
 * The exit half of a filter change: the current items lift away together. Resolves false if motion is reduced
 * or unsupported (swap at once, no entrance either). One keyframe, so items leave from wherever they are, even
 * mid-animation after a quick second click.
 */
export async function liftAway(items: readonly HTMLElement[]) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof HTMLElement.prototype.animate !== "function") return false;
  const leaving = items.map((item, index) =>
    item.animate([{ opacity: 0, transform: "translate3d(0, -12px, 0)" }], {
      duration: 240,
      delay: Math.min(index * 30, 120),
      easing: "cubic-bezier(0.4, 0, 1, 1)",
      fill: "forwards",
    }),
  );
  await Promise.allSettled(leaving.map((animation) => animation.finished));
  return true;
}
