"use client";

import { useEffect } from "react";
import { observeAutomationReveal } from "@/lib/utils/reveal-automation";
import { observeTextReveal } from "@/lib/utils/reveal-text";
import { observeScrollActivity, type ScrollActivity } from "@/lib/utils/scroll-activity";

function observeIntegrationFlow(activity: ScrollActivity) {
  const diagram = document.querySelector("[data-integration-diagram]");
  if (!diagram) return;

  let visible = false;
  const unsubscribe = activity.subscribe((scrolling) => {
    if (visible) diagram.toggleAttribute("data-flow-scrolling", scrolling);
  });

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    diagram.toggleAttribute("data-flow-scrolling", visible && activity.isScrolling);
    diagram.toggleAttribute("data-flow-visible", visible);
  });

  diagram.setAttribute("data-flow-ready", "");
  observer.observe(diagram);

  return () => {
    observer.disconnect();
    unsubscribe();
    diagram.removeAttribute("data-flow-scrolling");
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
    (animation) => "animationName" in animation && animation.animationName === "hero-entry",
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
      const stopFlow = observeIntegrationFlow(activity);
      const stopDial = observeSupportDial();
      const stopTextReveal = observeTextReveal(revealedText, activity);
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
