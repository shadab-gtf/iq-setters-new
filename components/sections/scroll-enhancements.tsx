"use client";

import { useEffect } from "react";
import { observeTextReveal } from "@/lib/utils/animate-section-text";
import { observeAutomationReveal } from "@/lib/utils/reveal-automation";
import { observeScrollActivity, type ScrollActivity } from "@/lib/utils/scroll-activity";

function observeIntegrationFlow() {
  const diagram = document.querySelector<HTMLElement>("[data-integration-diagram]");
  if (!diagram) return;

  const beamRoutes = new Map(
    [...diagram.querySelectorAll<SVGRectElement>("[data-beam-routes]")].map((beam) => {
      const masks = (beam.dataset.beamRoutes?.split(" ") ?? [])
        .map((id) => diagram.querySelector<SVGMaskElement>(`#${id}`))
        .filter((mask) => mask !== null);
      const currentMask = beam.parentElement?.getAttribute("mask");
      const index = Math.max(0, masks.findIndex((mask) => currentMask === `url(#${mask.id})`));
      const sequence = { masks, index };

      return [beam, sequence] as const;
    }),
  );

  function onBeamIteration(event: AnimationEvent) {
    const beam = event.target;
    if (event.animationName !== "integration-beam" || !(beam instanceof SVGRectElement)) return;

    const sequence = beamRoutes.get(beam);
    if (!sequence?.masks.length) return;

    sequence.index = (sequence.index + 1) % sequence.masks.length;
    const mask = sequence.masks[sequence.index];
    const { beamStart, beamTravel, beamFill } = mask.dataset;
    if (!beamStart || !beamTravel || !beamFill) return;

    // The strip is outside the rail at the loop boundary, so it can switch paths invisibly.
    beam.parentElement?.setAttribute("mask", `url(#${mask.id})`);
    beam.setAttribute("x", beamStart);
    beam.setAttribute("y", mask.getAttribute("y") ?? "0");
    beam.setAttribute("height", mask.getAttribute("height") ?? "0");
    beam.setAttribute("fill", beamFill);
    beam.style.setProperty("--integration-beam-travel", beamTravel);
  }

  const observer = new IntersectionObserver(([entry]) => {
    diagram.toggleAttribute("data-flow-visible", entry.isIntersecting);
  });

  diagram.setAttribute("data-flow-ready", "");
  observer.observe(diagram);
  diagram.addEventListener("animationiteration", onBeamIteration);

  return () => {
    observer.disconnect();
    diagram.removeEventListener("animationiteration", onBeamIteration);
    diagram.removeAttribute("data-flow-visible");
    diagram.removeAttribute("data-flow-ready");
  };
}

function observeSupportDial() {
  const support = document.getElementById("contact");
  const technology = document.getElementById("technology");
  if (!technology || !support) return;

  const landmarks = [technology.querySelector("[data-technology-body]") ?? technology, support];
  let cancelled = false;
  let stopAnimation: (() => void) | undefined;
  let observer: IntersectionObserver | undefined;

  const onApproach: IntersectionObserverCallback = (entries) => {
    if (cancelled || !entries.some((entry) => entry.isIntersecting)) return;
    disconnect();
    void import("@/lib/utils/rotate-support-dial").then(({ rotateSupportDial }) => {
      if (!cancelled) stopAnimation = rotateSupportDial(technology, support);
    }).catch(() => undefined);
  };

  function observeNearTop() {
    // Warm the dial when the technology content has entered the reading area.
    observer?.disconnect();
    const bottomInset = Math.max(0, document.documentElement.clientHeight - 32);
    observer = new IntersectionObserver(onApproach, { rootMargin: "0px 0px -" + bottomInset + "px" });
    for (const landmark of landmarks) observer.observe(landmark);
  }

  function disconnect() {
    observer?.disconnect();
    window.removeEventListener("resize", observeNearTop);
  }

  observeNearTop();
  window.addEventListener("resize", observeNearTop);

  return () => {
    cancelled = true;
    disconnect();
    stopAnimation?.();
  };
}

function observeEmblemPlayback(scrolling: boolean) {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;

  const videos = [...document.querySelectorAll<HTMLVideoElement>("[data-hero-emblem], [data-journey-emblem]")];
  const visible = new Set<HTMLVideoElement>();
  const hero = videos.find((video) => video.hasAttribute("data-hero-emblem"));
  const heroEntry = hero?.closest("section")?.getAnimations({ subtree: true }).filter(
    (animation) => "animationName" in animation && (animation.animationName === "hero-entry" || animation.animationName === "hero-phrase"),
  ) ?? [];
  let heroReady = heroEntry.length === 0;
  let disposed = false;

  function syncPlayback() {
    for (const video of videos) {
      if (scrolling || !visible.has(video)) {
        if (!video.paused) video.pause();
        continue;
      }

      if (video === hero && !heroReady) continue;
      if (!video.paused || video.ended) continue;
      if (!video.hasAttribute("src")) video.src = "/design/iq-emblem.mp4";
      video.playbackRate = 1.75;
      void video.play().catch(() => undefined);
    }
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const video = entry.target as HTMLVideoElement;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.1) visible.add(video);
      else visible.delete(video);
    }
    syncPlayback();
  }, { threshold: 0.1 });

  function showVideo(event: Event) {
    if (event.currentTarget instanceof HTMLVideoElement) {
      event.currentTarget.setAttribute("data-playing", "");
    }
  }

  for (const video of videos) {
    video.addEventListener("playing", showVideo);
    observer.observe(video);
  }

  if (!heroReady) {
    // Keep the poster in place while the entrance is using the compositor.
    void Promise.allSettled(heroEntry.map((animation) => animation.finished)).then(() => {
      if (disposed) return;
      heroReady = true;
      syncPlayback();
    });
  }

  return {
    setScrolling(value: boolean) {
      scrolling = value;
      syncPlayback();
    },
    dispose() {
      disposed = true;
      observer.disconnect();
      for (const video of videos) {
        video.removeEventListener("playing", showVideo);
        video.pause();
        video.removeAttribute("data-playing");
      }
    },
  };
}

function enableDesktopEnhancements(activity: ScrollActivity) {
  let startLenis: (() => () => void) | undefined;
  let disposeLenis: (() => void) | undefined;
  let emblems: ReturnType<typeof observeEmblemPlayback>;
  let disposed = false;

  function syncScroll(scrolling: boolean) {
    if (!scrolling && startLenis) {
      disposeLenis = startLenis();
      startLenis = undefined;
    }
    emblems?.setScrolling(scrolling);
  }

  const unsubscribe = activity.subscribe(syncScroll);

  void import("@/lib/utils/enhance-scroll").then(({ enhanceScroll }) => {
    if (disposed) return;
    startLenis = enhanceScroll;
    if (!activity.isScrolling) syncScroll(false);
  }).catch(() => undefined);

  function startEmblems() {
    emblems = observeEmblemPlayback(activity.isScrolling);
  }

  let cancelEmblems: () => void;
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(startEmblems, { timeout: 1200 });
    cancelEmblems = () => window.cancelIdleCallback(id);
  } else {
    const id = window.setTimeout(startEmblems, 200);
    cancelEmblems = () => window.clearTimeout(id);
  }

  return () => {
    disposed = true;
    unsubscribe();
    cancelEmblems();
    disposeLenis?.();
    emblems?.dispose();
  };
}

export function ScrollEnhancements() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = window.matchMedia("(min-width: 65.625rem) and (pointer: fine)");
    const revealedText = new WeakSet<Element>();
    let dispose: (() => void) | undefined;

    function configure() {
      dispose?.();
      dispose = undefined;
      if (!preference.matches) return;

      const activity = observeScrollActivity();
      const stopReveal = observeAutomationReveal();
      const stopFlow = observeIntegrationFlow();
      const stopDial = observeSupportDial();
      const stopTextReveal = observeTextReveal(revealedText);
      let stopDesktop: (() => void) | undefined;

      function configureDesktop() {
        stopDesktop?.();
        stopDesktop = desktop.matches ? enableDesktopEnhancements(activity) : undefined;
      }

      configureDesktop();
      desktop.addEventListener("change", configureDesktop);
      dispose = () => {
        desktop.removeEventListener("change", configureDesktop);
        stopDesktop?.();
        stopTextReveal?.();
        stopDial?.();
        stopFlow?.();
        stopReveal?.();
        activity.dispose();
      };
    }

    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      dispose?.();
    };
  }, []);

  return null;
}
