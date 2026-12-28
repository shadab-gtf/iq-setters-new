"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { FilterPills } from "@/website/components/common/filters/FilterPills";
import { liftAway } from "@/website/lib/motion/filter-transition";

export interface GalleryItem {
  id: string;
  category: string;
  /** Rendered on the server (SiteImage is server-only) and passed through. */
  image: ReactNode;
}

interface MomentsGalleryProps {
  allLabel: string;
  categories: readonly { id: string; label: string }[];
  items: readonly GalleryItem[];
  label: string;
}

const ALL = "all";
const closed = "inset(100% 0 0 0)";
const open = "inset(0)";
// The same curves as the scroll reveal: an even ease-in-out for the edge, a soft settle for the zoom.
const photoEasing = "cubic-bezier(0.77, 0, 0.175, 1)";
const settleEasing = "cubic-bezier(0.23, 1, 0.32, 1)";

/**
 * Filterable photo grid. A navy pill slides between the filters; on a change the current photos lift away,
 * then the new set opens from the bottom edge one after another. Everything animated is transform, opacity
 * or clip-path, and nothing re-renders during the motion.
 */
export function MomentsGallery({ allLabel, categories, items, label }: MomentsGalleryProps) {
  const filters = [{ id: ALL, label: allLabel }, ...categories];
  const [active, setActive] = useState(ALL);
  const [shown, setShown] = useState(ALL);
  const gridRef = useRef<HTMLUListElement>(null);
  const run = useRef(0);
  const entering = useRef(false);

  const visible = items.filter((item) => shown === ALL || item.category === shown);

  // New photos open from their bottom edge, staggered, once they are in the DOM.
  useLayoutEffect(() => {
    if (!entering.current) return;
    entering.current = false;
    const grid = gridRef.current;
    if (!grid) return;

    [...grid.querySelectorAll<HTMLElement>("[data-moment]")].forEach((slot, index) => {
      // A photo that stays in the new set still carries the lift-away animation; drop it before paint.
      for (const animation of slot.getAnimations()) animation.cancel();
      const surface = slot.querySelector<HTMLElement>("[data-clip-reveal]");
      const photo = surface?.querySelector("img");
      if (!surface) return;
      // Take over from the scroll reveal and its load intro, which may not have run yet.
      surface.style.clipPath = "";
      surface.style.animation = "none";
      if (photo) photo.style.animation = "none";

      const delay = index * 90;
      const play = () => {
        surface.animate([{ clipPath: closed }, { clipPath: open }], { duration: 1000, delay, easing: photoEasing, fill: "backwards" });
        photo?.animate([{ transform: "scale(1.1)" }, { transform: "scale(1)" }], { duration: 1400, delay, easing: settleEasing, fill: "backwards" });
      };
      if (photo && !photo.complete) {
        // Hold the frame shut until the image can paint, so it never opens on an empty box.
        const hold = surface.animate([{ clipPath: closed }, { clipPath: closed }], { duration: 10_000 });
        photo.loading = "eager";
        void photo.decode().catch(() => undefined).then(() => {
          hold.cancel();
          play();
        });
      } else {
        play();
      }
    });
  }, [shown]);

  async function select(id: string) {
    if (id === active) return;
    setActive(id);
    const current = ++run.current;
    const grid = gridRef.current;
    const animated = grid ? await liftAway([...grid.querySelectorAll<HTMLElement>("[data-moment]")]) : false;
    if (current !== run.current) return;
    entering.current = animated;
    setShown(id);
  }

  return (
    <>
      <FilterPills filters={filters} active={active} onSelect={(id) => void select(id)} label={label} className="mt-[clamp(32px,3.5vw,48px)]" />

      <ul ref={gridRef} role="list" className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-[clamp(16px,1.75vw,25px)]">
        {visible.map((item) => (
          <li key={item.id} data-moment className="aspect-[41/36]">
            <div data-clip-reveal="zoom" className="size-full overflow-clip rounded-[var(--figma-radius-20)] bg-page">
              {item.image}
            </div>
          </li>
        ))}
      </ul>
      <p className="sr-only" aria-live="polite">{`${visible.length} ${visible.length === 1 ? "photo" : "photos"}`}</p>
    </>
  );
}
