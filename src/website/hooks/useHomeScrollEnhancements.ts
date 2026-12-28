"use client";

import { useEffect } from "react";
import { observeTextReveal } from "@/website/lib/motion/animate-section-text";
import { enableDesktopEnhancements, observeIntegrationFlow, observeSupportDial } from "@/website/lib/motion/home-observers";
import { observeClipReveal } from "@/website/lib/motion/observe-clip-reveal";
import { observeRiseReveal } from "@/website/lib/motion/observe-rise-reveal";
import { observeAutomationReveal } from "@/website/lib/motion/reveal-automation";
import { observeScrollActivity } from "@/website/lib/motion/scroll-activity";

export function useHomeScrollEnhancements() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = window.matchMedia("(min-width: 65.625rem) and (pointer: fine)");
    const revealedText = new WeakSet<Element>();
    const revealedArtwork = new WeakSet<Element>();
    const risen = new WeakSet<Element>();
    let dispose: (() => void) | undefined;

    function configure() {
      dispose?.();
      dispose = undefined;
      if (!preference.matches) return;
      const main = document.getElementById("main");
      if (!main) return;

      const stopReveal = observeAutomationReveal();
      const stopFlow = observeIntegrationFlow();
      const stopDial = observeSupportDial();
      const stopTextReveal = observeTextReveal(revealedText, main);
      const stopArtReveal = observeClipReveal(main, revealedArtwork);
      const stopRise = observeRiseReveal(main, risen);
      let stopDesktop: (() => void) | undefined;

      function configureDesktop() {
        stopDesktop?.();
        stopDesktop = undefined;
        if (!desktop.matches) return;

        const activity = observeScrollActivity();
        const stopEnhancements = enableDesktopEnhancements(activity);
        stopDesktop = () => {
          stopEnhancements();
          activity.dispose();
        };
      }

      configureDesktop();
      desktop.addEventListener("change", configureDesktop);
      dispose = () => {
        desktop.removeEventListener("change", configureDesktop);
        stopDesktop?.();
        stopRise?.();
        stopArtReveal?.();
        stopTextReveal?.();
        stopDial?.();
        stopFlow?.();
        stopReveal?.();
      };
    }

    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      dispose?.();
    };
  }, []);
}
