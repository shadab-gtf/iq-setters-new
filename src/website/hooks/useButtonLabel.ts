"use client";

import { useEffect, useRef } from "react";
import { rollButtonLabel } from "@/website/lib/motion/roll-button-label";

export function useButtonLabel(labelText: string) {
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const label = labelRef.current;
    const button = label?.closest("a, button");
    const original = label?.firstElementChild;
    const text = original?.firstChild;
    if (!label || !(button instanceof HTMLElement) || !(original instanceof HTMLElement) || !(text instanceof Text)) return;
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
      stop = rollButtonLabel(label, original, text, () => { stop = undefined; });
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
  }, [labelText]);

  return labelRef;
}
