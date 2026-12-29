"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { BookingStage, StatusTone } from "@/website/types/products";

/** How long each step stays up while the tabs advance on their own. */
const stepDuration = 6500;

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

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    setAutoplay(true);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // On small screens the tabs scroll sideways; keep the active one in view without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const tab = tabRefs.current[active];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - 20, behavior: "smooth" });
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
        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-5"
      >
        {stages.map((stage, index) => {
          const selected = index === active;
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
              data-rise-reveal
              className={`group/tab relative flex w-[78%] shrink-0 snap-start flex-col rounded-[var(--figma-radius-16)] border px-6 pt-6 pb-5 text-left transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none sm:w-auto ${
                selected
                  ? "border-[color-mix(in_srgb,var(--figma-red)_45%,transparent)] bg-red-tint"
                  : "border-transparent bg-white shadow-[0_1px_20px_var(--figma-shadow-05)] hover:border-(--figma-red-20)"
              }`}
            >
              <span className={`text-xs/4 tabular-nums ${selected ? "text-brand-red-text" : "text-ink"}`}>
                <span className="sr-only">{stepLabel} </span>{String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-2 text-[15px]/5 font-medium text-ink">{stage.title}</span>
              <span className="mt-3 mb-5 text-xs/[18px] text-muted">{stage.summary}</span>
              <span aria-hidden="true" className="mt-auto block h-[3px] overflow-hidden rounded-full bg-(--figma-red-10)">
                {selected && (
                  <span
                    key={`${active}-${autoplay}`}
                    className="block h-full origin-left rounded-full bg-brand-red"
                    style={autoplay ? { animation: `intro-line ${stepDuration}ms linear both`, animationPlayState: running ? "running" : "paused" } : undefined}
                    onAnimationEnd={() => setActive((current) => (current + 1) % stages.length)}
                  />
                )}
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
            return (
              <div
                key={stage.title}
                id={`booking-panel-${index}`}
                role="tabpanel"
                aria-labelledby={`booking-tab-${index}`}
                tabIndex={selected ? 0 : -1}
                className={`col-start-1 row-start-1 grid gap-8 px-[clamp(20px,3vw,40px)] py-[clamp(28px,3.6vw,52px)] transition-[opacity,visibility] duration-500 ease-out motion-reduce:transition-none lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[clamp(32px,4vw,60px)] ${
                  selected ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                <div className={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${selected ? "translate-y-0" : "translate-y-3"}`}>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <p className="flex items-center gap-3 text-sm/5 text-white">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-red" />
                      {stage.module}
                    </p>
                    <p className="rounded-pill border border-white/30 px-4 py-1.5 text-xs/4 text-white/90">{stage.badge}</p>
                  </div>
                  <h3 className="mt-[clamp(24px,2.6vw,36px)] text-[clamp(26px,2.5vw,36px)]/[1.22] font-normal tracking-[-0.01em] text-balance text-white">
                    {stage.heading}
                  </h3>
                  <p className="mt-5 max-w-[420px] text-sm/[22px] font-light text-white/80">{stage.description}</p>
                  <p className="mt-[clamp(24px,3.2vw,48px)] flex items-center gap-3 text-sm/5 text-[#3DDC97]">
                    <CheckIcon className="size-5" />
                    {stage.status}
                  </p>
                </div>

                <div className={`rounded-[22px] bg-white p-[clamp(18px,2.2vw,30px)] transition-transform delay-75 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${selected ? "translate-y-0" : "translate-y-4"}`}>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-[clamp(16px,1.35vw,19px)]/6 font-medium text-ink">{record.title}</p>
                    <p className="shrink-0 rounded-pill bg-[#E3F6EC] px-4 py-1.5 text-xs/4 text-[#0B7A47]">{record.state}</p>
                  </div>
                  <dl className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
                    {record.fields.map((field) => (
                      <div key={field.label} className="rounded-[var(--figma-radius-12)] bg-red-tint px-4 py-4">
                        <dt className="text-xs/4 text-muted">{field.label}</dt>
                        <dd className="mt-2.5 text-[13px]/[18px] font-medium text-ink">{field.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <dl className="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-(--figma-gray-border) pt-5 text-[13px]/5">
                    {record.checks.map((check) => (
                      <div key={check.label} className="flex gap-1">
                        <dt className="text-muted">{check.label}:</dt>
                        <dd className={`font-medium ${toneClass[check.tone ?? "default"]}`}>{check.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs/4 text-muted">
                    <p>
                      {stepLabel} {index + 1} of {stages.length} · {record.stageLabel}
                    </p>
                    <p>{record.note}</p>
                  </div>
                  <div aria-hidden="true" className="mt-3 h-[3px] overflow-hidden rounded-full bg-(--figma-gray-border)">
                    <div
                      className="h-full origin-left rounded-full bg-brand-red transition-transform delay-200 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                      style={{ transform: `scaleX(${selected ? (index + 1) / stages.length : index / stages.length})` }}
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
