"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";

interface RelatedSliderProps {
  heading: ReactNode;
  /** Server-rendered cards, one per slide. */
  slides: readonly { key: string; card: ReactNode }[];
  labels: { previous: string; next: string };
  /** Id of the heading, to name the carousel region. */
  labelledBy: string;
}

const arrow =
  "grid size-12 cursor-pointer place-items-center rounded-full border border-(--figma-stat-border) bg-white text-ink transition-[border-color,color,opacity] duration-200 hover:border-brand-red hover:text-brand-red-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-default disabled:opacity-35 disabled:hover:border-(--figma-stat-border) disabled:hover:text-ink motion-reduce:transition-none";

/**
 * Related articles in a draggable Embla carousel: about one and a bit cards on phones, two on tablets and three
 * on desktop. Arrow buttons step a page at a time, and a progress rail shows how far along the row you are.
 */
export function RelatedSlider({ heading, slides, labels, labelledBy }: RelatedSliderProps) {
  const [viewportRef, embla] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    slidesToScroll: "auto",
    duration: 32,
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [progress, setProgress] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  const sync = useCallback((api: NonNullable<typeof embla>) => {
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
    setSnapCount(api.scrollSnapList().length);
  }, []);

  const track = useCallback((api: NonNullable<typeof embla>) => {
    setProgress(Math.max(0, Math.min(1, api.scrollProgress())));
  }, []);

  useEffect(() => {
    if (!embla) return;
    // Embla has already initialised by now; read its first state once layout has settled.
    const frame = requestAnimationFrame(() => {
      sync(embla);
      track(embla);
    });
    embla.on("select", sync).on("reInit", sync).on("reInit", track).on("scroll", track);
    return () => {
      cancelAnimationFrame(frame);
      embla.off("select", sync).off("reInit", sync).off("reInit", track).off("scroll", track);
    };
  }, [embla, sync, track]);

  // Keyboard users tabbing into a card that is off to the side get it scrolled into view.
  function revealFocused(index: number) {
    if (!embla) return;
    if (!embla.slidesInView().includes(index)) embla.scrollTo(embla.internalEngine().slideRegistry.findIndex((group) => group.includes(index)));
  }

  const scrollable = snapCount > 1;

  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        {heading}
        {scrollable && (
          <div className="hidden shrink-0 gap-3 sm:flex">
            <button type="button" className={arrow} onClick={() => embla?.scrollPrev()} disabled={!canPrev} aria-label={labels.previous}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                <path d="M19.5 12h-15M10.5 6l-6 6 6 6" />
              </svg>
            </button>
            <button type="button" className={arrow} onClick={() => embla?.scrollNext()} disabled={!canNext} aria-label={labels.next}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                <path d="M4.5 12h15M13.5 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-labelledby={labelledBy}
        className="mt-[clamp(28px,3.4vw,48px)]"
      >
        {/* The viewport bleeds a little past the container on phones so the next card peeks in. */}
        <div ref={viewportRef} data-rise-reveal className="overflow-hidden max-sm:mr-[calc(var(--figma-gutter)*-1)]">
          <ul role="list" className="-ml-[clamp(16px,2vw,28px)] flex touch-pan-y touch-pinch-zoom backface-hidden">
            {slides.map((slide, index) => (
              <li
                key={slide.key}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`}
                onFocusCapture={() => revealFocused(index)}
                className="min-w-0 shrink-0 grow-0 basis-[86%] pl-[clamp(16px,2vw,28px)] sm:basis-1/2 lg:basis-1/3"
              >
                {slide.card}
              </li>
            ))}
          </ul>
        </div>

        {scrollable && (
          <div className="mt-8 flex items-center gap-5">
            <div className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-(--figma-stat-border)" aria-hidden="true">
              <div
                className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-brand-red"
                style={{ transform: `scaleX(${1 / snapCount + progress * (1 - 1 / snapCount)})` }}
              />
            </div>
            <div className="flex gap-3 sm:hidden">
              <button type="button" className={arrow} onClick={() => embla?.scrollPrev()} disabled={!canPrev} aria-label={labels.previous}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  <path d="M19.5 12h-15M10.5 6l-6 6 6 6" />
                </svg>
              </button>
              <button type="button" className={arrow} onClick={() => embla?.scrollNext()} disabled={!canNext} aria-label={labels.next}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  <path d="M4.5 12h15M13.5 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
