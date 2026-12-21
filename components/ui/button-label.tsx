"use client";

import { useEffect, useRef } from "react";

const rollDuration = 910;
const rollEase = "cubic-bezier(0.333333, 0.666667, 0.666667, 1)";
const letterEase = "linear(0, 0.40951, 0.67232, 0.83193, 0.92224, 0.96875, 0.98976, 0.99757, 0.99968, 0.99999, 1)";

interface LabelLetter {
  text: string;
  x: number;
  y: number;
}

function rollLabel(label: HTMLElement, original: HTMLElement, text: Text, release: () => void) {
  const bounds = original.getBoundingClientRect();
  const lineHeight = Number.parseFloat(getComputedStyle(original).lineHeight);
  if (!bounds.width || !Number.isFinite(lineHeight)) return;

  const range = document.createRange();
  const segments = new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text.data);
  const letters: LabelLetter[] = [];

  for (const { segment, index } of segments) {
    if (!segment.trim()) continue;
    range.setStart(text, index);
    range.setEnd(text, index + segment.length);
    const rect = range.getBoundingClientRect();
    letters.push({ text: segment, x: rect.left - bounds.left, y: rect.top });
  }

  if (!letters.length) return;

  const overlay = document.createElement("span");
  overlay.className = "pointer-events-none absolute inset-0 select-none [clip-path:inset(0_-0.15em)]";
  overlay.setAttribute("aria-hidden", "true");

  const stack = document.createElement("span");
  stack.className = "absolute inset-0";
  overlay.append(stack);

  const firstLine = letters[0].y;
  const animations: Animation[] = [];
  const lastLetter = Math.max(1, letters.length - 1);
  const easing = CSS.supports("animation-timing-function", letterEase) ? letterEase : "cubic-bezier(0.23, 1, 0.32, 1)";

  function addLetter(letter: LabelLetter, top: number, from: string, to: string, delay: number) {
    const mask = document.createElement("span");
    mask.className = "absolute [clip-path:inset(0_-0.25em)]";
    mask.style.left = `${letter.x}px`;
    mask.style.top = `${top}px`;
    mask.style.height = `${lineHeight}px`;

    const glyph = document.createElement("span");
    glyph.className = "block w-max";
    glyph.textContent = letter.text;
    mask.append(glyph);
    stack.append(mask);

    animations.push(glyph.animate([{ transform: from }, { transform: to }], {
      duration: rollDuration,
      delay,
      easing,
      fill: "both",
    }));
  }

  letters.forEach((letter, index) => {
    const top = Math.round((letter.y - firstLine) / lineHeight) * lineHeight;
    const stagger = (letters.length - 1 - index) / lastLetter;
    addLetter(letter, top, "translateY(0)", "translateY(-100%)", stagger * 150);
    addLetter(letter, top + bounds.height, "translateY(100%)", "translateY(0)", stagger * 400);
  });

  label.append(overlay);
  original.style.opacity = "0";
  animations.push(stack.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], {
    duration: rollDuration,
    easing: rollEase,
    fill: "both",
  }));

  let stopped = false;

  function stop() {
    if (stopped) return;
    stopped = true;
    for (const animation of animations) animation.cancel();
    overlay.remove();
    original.style.removeProperty("opacity");
    release();
  }

  void Promise.allSettled(animations.map((animation) => animation.finished)).then(stop);
  return stop;
}

export function ButtonLabel({ children }: { children: string }) {
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const label = labelRef.current;
    const button = label?.closest("a");
    const original = label?.firstElementChild;
    const text = original?.firstChild;
    if (!label || !button || !(original instanceof HTMLElement) || !(text instanceof Text)) return;
    if (typeof Element.prototype.animate !== "function" || typeof Intl.Segmenter !== "function") return;

    const motion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let stop: (() => void) | undefined;

    function reset() {
      stop?.();
      stop = undefined;
    }

    const enter = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType === "touch") return;
      reset();
      stop = rollLabel(label, original, text, () => { stop = undefined; });
    };

    function focus(event: FocusEvent) {
      if (event.target instanceof Element && event.target.matches(":focus-visible")) reset();
    }

    button.addEventListener("pointerenter", enter);
    button.addEventListener("focusin", focus);
    window.addEventListener("resize", reset);
    motion.addEventListener("change", reset);

    return () => {
      button.removeEventListener("pointerenter", enter);
      button.removeEventListener("focusin", focus);
      window.removeEventListener("resize", reset);
      motion.removeEventListener("change", reset);
      reset();
    };
  }, [children]);

  return <span ref={labelRef} className="relative min-w-0"><span className="block">{children}</span></span>;
}
