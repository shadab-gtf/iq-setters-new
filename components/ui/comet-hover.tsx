"use client";

import { useEffect, useRef } from "react";

interface SpringAxis {
  position: number;
  velocity: number;
  target: number;
}

const liftDuration = 200;
const rotateDepth = 17.5;
const translateDepth = 20;
const springDamping = 5;
const springFrequency = Math.sqrt(75);

function clampPointer(position: number) {
  return Math.max(-0.5, Math.min(0.5, position));
}

// Match a spring with stiffness 100, damping 10 and mass 1 at any refresh rate.
function advanceSpring(axis: SpringAxis, seconds: number) {
  const offset = axis.position - axis.target;
  const amplitude = (axis.velocity + springDamping * offset) / springFrequency;
  const sine = Math.sin(springFrequency * seconds);
  const cosine = Math.cos(springFrequency * seconds);
  const decay = Math.exp(-springDamping * seconds);
  const displacement = offset * cosine + amplitude * sine;

  axis.position = axis.target + decay * displacement;
  axis.velocity = decay * (springFrequency * (amplitude * cosine - offset * sine) - springDamping * displacement);
}

function springSettled(axis: SpringAxis) {
  return Math.abs(axis.position - axis.target) < 0.0005 && Math.abs(axis.velocity) < 0.005;
}

export function CometHover() {
  const overlayRef = useRef<HTMLSpanElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const glare = glareRef.current;
    const card = overlay?.parentElement;
    const frame = card?.parentElement;
    if (!overlay || !glare || !card || !frame) return;

    const motion = window.matchMedia("(min-width: 48rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const x = { position: 0, velocity: 0, target: 0 };
    const y = { position: 0, velocity: 0, target: 0 };
    let bounds: DOMRect;
    let pageLeft = 0;
    let pageTop = 0;
    let width = 0;
    let height = 0;
    let diagonal = 1;
    let baseTransform: string | undefined;
    let hovered = false;
    let animationFrame = 0;
    let lastFrame = 0;
    let lift = 0;
    let liftFrom = 0;
    let liftStartedAt = 0;

    const reset = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      hovered = false;
      lift = 0;
      baseTransform = undefined;
      x.position = x.velocity = x.target = 0;
      y.position = y.velocity = y.target = 0;
      card.style.removeProperty("transform");
      overlay.style.removeProperty("opacity");
      glare.removeAttribute("style");
    };

    const draw = (time: number) => {
      animationFrame = 0;
      const seconds = Math.max(0, time - lastFrame) / 1000;
      lastFrame = time;
      advanceSpring(x, seconds);
      advanceSpring(y, seconds);

      const progress = Math.min(1, Math.max(0, (time - liftStartedAt) / liftDuration));
      const easedProgress = progress * progress * (3 - 2 * progress);
      lift = liftFrom + ((hovered ? 1 : 0) - liftFrom) * easedProgress;
      const settled = springSettled(x) && springSettled(y) && progress === 1;

      if (settled && !hovered) {
        reset();
        return;
      }

      const offsetX = clampPointer(x.position);
      const offsetY = clampPointer(y.position);
      const translate = `translate3d(${offsetX * 2 * translateDepth}px, ${offsetY * -2 * translateDepth}px, ${lift * 50}px)`;
      const rotate = `rotateX(${offsetY * 2 * rotateDepth}deg) rotateY(${offsetX * -2 * rotateDepth}deg)`;
      card.style.transform = `${translate} ${baseTransform ?? ""} perspective(1200px) ${rotate} scale(${1 + lift * 0.05})`;
      overlay.style.opacity = String(lift * 0.6);

      const centerX = (offsetX + 0.5) * width;
      const centerY = (offsetY + 0.5) * height;
      const radius = Math.hypot(Math.max(centerX, width - centerX), Math.max(centerY, height - centerY));
      glare.style.transform = `translate3d(${centerX - diagonal}px, ${centerY - diagonal}px, 0) scale(${radius / diagonal})`;

      if (!settled) animationFrame = requestAnimationFrame(draw);
    };

    const scheduleFrame = () => {
      if (animationFrame) return;
      lastFrame = performance.now();
      animationFrame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      if (!hovered || event.pointerType === "touch") return;
      x.target = clampPointer((event.pageX - pageLeft) / bounds.width - 0.5);
      y.target = clampPointer((event.pageY - pageTop) / bounds.height - 0.5);
      scheduleFrame();
    };

    const enter = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType === "touch") return;
      bounds = frame.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      pageLeft = bounds.left + window.scrollX;
      pageTop = bounds.top + window.scrollY;

      if (baseTransform === undefined) {
        const restingTransform = getComputedStyle(card).transform;
        baseTransform = restingTransform === "none" ? "" : restingTransform;
      }
      width = overlay.offsetWidth;
      height = overlay.offsetHeight;
      diagonal = Math.hypot(width, height) || 1;
      glare.style.width = glare.style.height = `${2 * diagonal}px`;

      hovered = true;
      liftFrom = lift;
      liftStartedAt = performance.now();
      move(event);
    };

    const leave = () => {
      if (!hovered) return;
      hovered = false;
      x.target = y.target = 0;
      liftFrom = lift;
      liftStartedAt = performance.now();
      scheduleFrame();
    };

    frame.addEventListener("pointerenter", enter);
    frame.addEventListener("pointermove", move);
    frame.addEventListener("pointerleave", leave);
    frame.addEventListener("pointercancel", leave);
    window.addEventListener("resize", reset);
    motion.addEventListener("change", reset);

    return () => {
      frame.removeEventListener("pointerenter", enter);
      frame.removeEventListener("pointermove", move);
      frame.removeEventListener("pointerleave", leave);
      frame.removeEventListener("pointercancel", leave);
      window.removeEventListener("resize", reset);
      motion.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return (
    <span ref={overlayRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] opacity-0 mix-blend-overlay">
      <span ref={glareRef} className="absolute top-0 left-0 [background:radial-gradient(circle_closest-side,rgb(255_255_255/0.9)_10%,rgb(255_255_255/0.75)_20%,transparent_80%)]" />
    </span>
  );
}
