"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { BookingStage, StatusTone } from "@/website/types/products";

type Gsap = typeof import("gsap")["gsap"];

/** How long each step stays up while the tabs advance on their own. */
const stepDuration = 6500;

/** One curve for every move in the tabs, so the hand-off reads as a single motion. */
const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const toneClass: Record<StatusTone | "default", string> = {
  positive: "text-[#0B7A47]",
  pending: "text-[#9A5B00]",
  default: "text-ink",
};

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface BookingFlowTabsProps {
  stages: readonly BookingStage[];
  stepLabel: string;
}

/**
 * The four post-sales steps as tabs over one navy panel. While the section is on screen the tabs advance on their
 * own (the active tab's bar shows the time left); hovering or focusing pauses them, and choosing a tab stops them
 * for good. Every panel sits in the same grid cell, so the panel never changes height when the step changes.
 */
export function BookingFlowTabs({ stages, stepLabel }: BookingFlowTabsProps) {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const highlightRef = useRef<HTMLSpanElement>(null);
  // GSAP downloads after the page is up, only when motion is welcome. Until then everything simply shows.
  const gsapRef = useRef<Gsap | null>(null);
  const [motionReady, setMotionReady] = useState(false);
  // False while the panel waits below the fold for its first entrance.
  const revealedRef = useRef(true);
  const activeRef = useRef(active);
  const shownRef = useRef(active);
  // Where the highlight sits before GSAP takes it over. Until it has measured, the active tab draws its own tint.
  const [glide, setGlide] = useState<CSSProperties | null>(null);
  const placedRef = useRef(false);
  const count = stages.length;

  /** The panel's entrance: each piece drops in from just above, top to bottom; the step bar fills on. */
  const play = useCallback(
    (index: number, fromStep: number) => {
      const gsap = gsapRef.current;
      const panel = panelRefs.current[index];
      if (!gsap || !panel) return;
      const pieces = panel.querySelectorAll("[data-cascade]");
      const bar = panel.querySelector("[data-progress]");
      gsap
        .timeline({ defaults: { overwrite: "auto" } })
        .fromTo(pieces, { autoAlpha: 0, y: -18 }, { autoAlpha: 1, y: 0, duration: 1.15, ease: "expo.out", stagger: 0.085, clearProps: "transform" })
        .fromTo(bar, { scaleX: fromStep / count }, { scaleX: (index + 1) / count, duration: 1.4, ease: "power3.inOut" }, 0.5);
    },
    [count],
  );

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let first = true;
    const place = () => {
      const tab = tabRefs.current[activeRef.current];
      if (!tab) return;
      const box = { width: tab.offsetWidth, height: tab.offsetHeight, x: tab.offsetLeft, y: tab.offsetTop };
      const gsap = gsapRef.current;
      if (gsap && highlightRef.current) {
        // The first time GSAP takes over it jumps into place; after that a change of step glides.
        if (first && placedRef.current) gsap.to(highlightRef.current, { ...box, duration: 0.85, ease: "expo.out", overwrite: "auto" });
        else gsap.set(highlightRef.current, box);
        placedRef.current = true;
      } else {
        setGlide({ width: box.width, height: box.height, transform: `translate3d(${box.x}px, ${box.y}px, 0)` });
      }
      first = false;
    };
    activeRef.current = active;
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active, motionReady]);

  // A new step plays its entrance, carrying the bar on from the step before.
  useLayoutEffect(() => {
    const previous = shownRef.current;
    shownRef.current = active;
    if (previous !== active && revealedRef.current) play(active, previous + 1);
  }, [active, play]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    setAutoplay(true);
    let cancelled = false;
    // Only a panel still below the fold waits hidden for its entrance; one already on screen never blinks out.
    const waiting = root.getBoundingClientRect().top > window.innerHeight * 0.8;

    import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      gsapRef.current = gsap;
      const panel = panelRefs.current[activeRef.current];
      if (waiting && panel) {
        revealedRef.current = false;
        gsap.set(panel.querySelectorAll("[data-cascade]"), { autoAlpha: 0, y: -18 });
        gsap.set(panel.querySelector("[data-progress]"), { scaleX: 0 });
      }
      setMotionReady(true);
    }, () => undefined);

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting && !revealedRef.current) {
        revealedRef.current = true;
        play(activeRef.current, 0);
      }
    }, { threshold: 0.35 });
    observer.observe(root);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [play]);

  // On small screens the tabs scroll sideways: centre the active one (the first and last rest against the edges,
  // where the scroll stops), without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const tab = tabRefs.current[active];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const running = autoplay && inView && !held;

  function choose(index: number, focus = false) {
    setAutoplay(false);
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = stages.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next, true);
  }

  return (
    <div
      ref={rootRef}
      className="mt-[clamp(40px,4.2vw,60px)]"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false); }}
    >
      <div
        ref={listRef}
        role="tablist"
        aria-label="Post-sales steps"
        onKeyDown={onKeyDown}
        data-rise-reveal
        className="relative -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-5"
      >
        <span
          ref={highlightRef}
          aria-hidden="true"
          style={motionReady ? undefined : (glide ?? undefined)}
          className={`pointer-events-none absolute top-0 left-0 z-10 rounded-[var(--figma-radius-16)] border border-[color-mix(in_srgb,var(--figma-red)_45%,transparent)] bg-[color-mix(in_srgb,var(--figma-red)_5%,transparent)] ${motionReady ? "transition-opacity" : "transition-[transform,width,height,opacity]"} duration-[640ms] ${ease} motion-reduce:transition-none ${glide ? "opacity-100" : "opacity-0"}`}
        />
        {stages.map((stage, index) => {
          const selected = index === active;
          const ownTint = selected && !glide;
          return (
            <button
              key={stage.title}
              ref={(node) => { tabRefs.current[index] = node; }}
              id={`booking-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`booking-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => choose(index)}
              className={`group/tab relative flex cursor-pointer w-[78%] shrink-0 snap-center flex-col rounded-[var(--figma-radius-16)] border px-6 pt-6 pb-5 text-left transition-[background-color,border-color,box-shadow,scale] duration-[400ms] ${ease} active:scale-[0.985] motion-reduce:transition-none sm:w-auto ${
                ownTint
                  ? "border-[color-mix(in_srgb,var(--figma-red)_45%,transparent)] bg-red-tint"
                  : `border-transparent bg-white shadow-[0_1px_20px_var(--figma-shadow-05)] ${selected ? "" : "hover:border-(--figma-red-20)"}`
              }`}
            >
              <span className={`text-xs/4 tabular-nums transition-colors duration-[400ms] ${selected ? "text-brand-red-text" : "text-ink"}`}>
                <span className="sr-only">{stepLabel} </span>{String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-2 text-[15px]/5 font-medium text-ink">{stage.title}</span>
              <span className="mt-3 mb-5 text-xs/[18px] text-muted">{stage.summary}</span>
              <span aria-hidden="true" className="mt-auto block h-[3px] overflow-hidden rounded-full bg-(--figma-red-10)">
                <span
                  key={selected ? `${active}-${autoplay}` : "idle"}
                  className={`block h-full rounded-full bg-brand-red ${selected ? "origin-left" : `origin-right scale-x-0 transition-transform duration-500 ${ease}`}`}
                  style={
                    selected
                      ? autoplay
                        ? { animation: `intro-line ${stepDuration}ms linear both`, animationPlayState: running ? "running" : "paused" }
                        : { animation: `intro-line 700ms cubic-bezier(0.22,1,0.36,1) both` }
                      : undefined
                  }
                  onAnimationEnd={() => {
                    if (selected && autoplay) setActive((current) => (current + 1) % stages.length);
                  }}
                />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-[28px] bg-[color-mix(in_srgb,var(--figma-navy)_8%,var(--figma-white))] p-1.5 lg:mt-7" data-rise-reveal>
        <div className="grid overflow-hidden rounded-[22px] bg-navy">
          {stages.map((stage, index) => {
            const selected = index === active;
            const { record } = stage;
            // The navy panel and white card never move; only the content inside them drops in, top to bottom.
            const place = selected ? "visible" : "invisible";
            return (
              <div
                key={stage.title}
                ref={(node) => { panelRefs.current[index] = node; }}
                id={`booking-panel-${index}`}
                role="tabpanel"
                aria-labelledby={`booking-tab-${index}`}
                tabIndex={selected ? 0 : -1}
                className={`col-start-1 row-start-1 grid gap-8 px-[clamp(20px,3vw,40px)] py-[clamp(28px,3.6vw,52px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[clamp(32px,4vw,60px)] ${place}`}
              >
                <div>
                  <div data-cascade className={`flex flex-wrap items-center gap-x-6 gap-y-3`}>
                    <p className="flex items-center gap-3 text-sm/5 text-white">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-red" />
                      {stage.module}
                    </p>
                    <p className="rounded-pill border border-white/30 px-4 py-1.5 text-xs/4 text-white/90">{stage.badge}</p>
                  </div>
                  <h3 data-cascade className={`mt-[clamp(24px,2.6vw,36px)] text-[clamp(26px,2.5vw,36px)]/[1.22] font-normal tracking-[-0.01em] text-balance text-white`}>
                    {stage.heading}
                  </h3>
                  <p data-cascade className={`mt-5 max-w-[420px] text-sm/[22px] font-light text-white/80`}>{stage.description}</p>
                  <p data-cascade className={`mt-[clamp(24px,3.2vw,48px)] flex items-center gap-3 text-sm/5 text-[#3DDC97]`}>
                    <CheckIcon className="size-5" />
                    {stage.status}
                  </p>
                </div>

                <div className="rounded-[22px] bg-white p-[clamp(18px,2.2vw,30px)]">
                  <div data-cascade className={`flex items-center justify-between gap-4`}>
                    <p className="text-[clamp(16px,1.35vw,19px)]/6 font-medium text-ink">{record.title}</p>
                    <p className="shrink-0 rounded-pill bg-[#E3F6EC] px-4 py-1.5 text-xs/4 text-[#0B7A47]">{record.state}</p>
                  </div>
                  <dl className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
                    {record.fields.map((field) => (
                      <div
                        key={field.label}
                        data-cascade
                        className="rounded-[var(--figma-radius-12)] bg-red-tint px-4 py-4"
                      >
                        <dt className="text-xs/4 text-muted">{field.label}</dt>
                        <dd className="mt-2.5 text-[13px]/[18px] font-medium text-ink">{field.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <dl data-cascade className={`mt-6 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-(--figma-gray-border) pt-5 text-[13px]/5`}>
                    {record.checks.map((check) => (
                      <div key={check.label} className="flex gap-1">
                        <dt className="text-muted">{check.label}:</dt>
                        <dd className={`font-medium ${toneClass[check.tone ?? "default"]}`}>{check.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div data-cascade className={`mt-5 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs/4 text-muted`}>
                    <p>
                      {stepLabel} {index + 1} of {stages.length} · {record.stageLabel}
                    </p>
                    <p>{record.note}</p>
                  </div>
                  <div aria-hidden="true" className="mt-3 h-[3px] overflow-hidden rounded-full bg-(--figma-gray-border)">
                    <div
                      data-progress className="h-full origin-left rounded-full bg-brand-red"
                      style={{ transform: `scaleX(${(index + 1) / stages.length})` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
