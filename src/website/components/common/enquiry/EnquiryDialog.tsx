"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { EnquiryForm } from "@/website/components/common/enquiry/EnquiryForm";
import type { EnquiryContent } from "@/website/types/enquiry";

export interface EnquiryDialogProps {
  content: EnquiryContent;
  /** The link that opened the dialog: it grows out of this and shrinks back into it. */
  trigger: HTMLElement;
  open: boolean;
  onClose: () => void;
}

const openEasing = "cubic-bezier(0.2, 0.9, 0.1, 1)";
const closeEasing = "cubic-bezier(0.5, 0, 0.75, 0.15)";

/** The transform that lays the panel exactly over the trigger, like a window minimised into the Dock. */
function fromTrigger(panel: HTMLElement, trigger: HTMLElement) {
  const box = panel.getBoundingClientRect();
  const origin = trigger.getBoundingClientRect();
  // A hidden trigger (say, in a closed mobile menu) has no box: fall back to a gentle zoom from the centre.
  if (origin.width === 0 || origin.height === 0) return "translate3d(0, 12px, 0) scale(0.94)";
  const dx = origin.left + origin.width / 2 - (box.left + box.width / 2);
  const dy = origin.top + origin.height / 2 - (box.top + box.height / 2);
  const sx = Math.max(origin.width / box.width, 0.08);
  const sy = Math.max(origin.height / box.height, 0.04);
  return `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
}

/**
 * A native modal dialog (focus stays inside, Escape closes, the page behind is inert) whose panel grows out of
 * the button that opened it and shrinks back into it on close. Only transform and opacity animate.
 */
export default function EnquiryDialog({ content, trigger, open, onClose }: EnquiryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  // A fresh form each time the dialog opens, so a sent enquiry doesn't greet the next visit.
  const [session, setSession] = useState(0);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const panel = panelRef.current;
    const body = bodyRef.current;
    const shade = shadeRef.current;
    if (!dialog || !panel || !body || !shade) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const settle = () => {
      for (const element of [panel, body, shade]) for (const animation of element.getAnimations()) animation.cancel();
    };

    if (open && !dialog.open) {
      settle();
      dialog.showModal();
      dialog.scrollTop = 0;
      document.documentElement.dataset.sheetOpen = "";
      if (reduce) {
        shade.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 });
        return;
      }
      panel.animate([{ transform: fromTrigger(panel, trigger), opacity: 0.4 }, { opacity: 1, offset: 0.35 }, { transform: "none", opacity: 1 }], { duration: 620, easing: openEasing });
      body.animate([{ opacity: 0 }, { opacity: 0, offset: 0.3 }, { opacity: 1 }], { duration: 620, easing: "ease-out" });
      shade.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: "ease-out" });
      return;
    }

    if (!open && dialog.open) {
      const finish = () => {
        dialog.close();
        settle();
        delete document.documentElement.dataset.sheetOpen;
        setSession((value) => value + 1);
      };
      if (reduce) return finish();
      const shrink = panel.animate([{ transform: "none", opacity: 1 }, { opacity: 1, offset: 0.7 }, { transform: fromTrigger(panel, trigger), opacity: 0 }], {
        duration: 420,
        easing: closeEasing,
        fill: "forwards",
      });
      body.animate([{ opacity: 1 }, { opacity: 0, offset: 0.45 }, { opacity: 0 }], { duration: 420, fill: "forwards" });
      shade.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: "ease-in", fill: "forwards" });
      shrink.finished.then(finish, finish);
    }
  }, [open, trigger]);

  // Leaving the page with the dialog up must not leave the document locked.
  useEffect(() => () => void delete document.documentElement.dataset.sheetOpen, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enquiry-title"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 text-ink backdrop:bg-transparent"
    >
      <div ref={shadeRef} aria-hidden="true" className="fixed inset-0 bg-[rgb(0_20_50/0.42)] backdrop-blur-[3px]" />
      <div
        className="relative grid min-h-full place-items-center p-3 sm:p-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div ref={panelRef} className="relative w-full max-w-[960px] origin-center overflow-hidden rounded-[var(--figma-radius-20)] bg-white shadow-[0_30px_80px_-20px_rgb(0_20_50/0.45)] will-change-transform">
          <div ref={bodyRef}>
            <EnquiryForm key={session} content={content} onDone={onClose} />
          </div>
        </div>
      </div>
    </dialog>
  );
}
