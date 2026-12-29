"use client";

import { useEffect, useState, type ComponentType } from "react";
import type { EnquiryDialogProps } from "@/website/components/common/enquiry/EnquiryDialog";
import { demoHref } from "@/website/services/data/siteLinks";

type Dialog = ComponentType<Omit<EnquiryDialogProps, "content">>;

let request: Promise<Dialog> | undefined;
/** The dialog, its form and its copy download together, once, when someone heads for a trigger. */
const loadDialog = () => {
  request ??= import("@/website/components/common/enquiry/LoadedEnquiryDialog").then((module) => module.default, (error: unknown) => {
    request = undefined;
    throw error;
  });
  return request;
};

/** Hands an opened dialog to the mounted Enquiry, or holds it until one mounts. */
let show: ((dialog: Dialog, link: HTMLElement) => void) | null = null;
let pending: { dialog: Dialog; link: HTMLElement } | null = null;

function present(dialog: Dialog, link: HTMLElement) {
  if (show) show(dialog, link);
  else pending = { dialog, link };
}

const selector = `a[href="${demoHref}"]`;
const findTrigger = (target: EventTarget | null) => (target instanceof Element ? target.closest<HTMLElement>(selector) : null);

/*
 * The listeners go on as soon as this module runs, before React hydrates the page. A click that arrives while
 * hydration is still under way would otherwise be held back by React and never reach a listener added later,
 * so an early click on "Schedule a demo" would do nothing at all. On the window, in the capture phase, these
 * also run before any other click handling. Modified clicks (new tab and so on) keep the plain link, which
 * lands on the contact form.
 */
if (typeof window !== "undefined") {
  const warm = (event: Event) => {
    if (findTrigger(event.target)) loadDialog().catch(() => undefined);
  };
  window.addEventListener("pointerover", warm, { passive: true });
  window.addEventListener("focusin", warm);
  window.addEventListener(
    "click",
    (event) => {
      const link = findTrigger(event.target);
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      // If the download fails, fall back to the link itself.
      loadDialog().then(
        (component) => present(component, link),
        () => window.location.assign(link.getAttribute("href") ?? demoHref),
      );
    },
    true,
  );
}

/** The enquiry popup that every "Schedule a demo" link opens. Mounted once, in the header. */
export function Enquiry() {
  const [Dialog, setDialog] = useState<Dialog | null>(null);
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    show = (dialog, link) => {
      setDialog(() => dialog);
      setTrigger(link);
      setOpen(true);
    };
    if (pending) {
      show(pending.dialog, pending.link);
      pending = null;
    }
    return () => {
      show = null;
    };
  }, []);

  if (!Dialog || !trigger) return null;
  return <Dialog trigger={trigger} open={open} onClose={() => setOpen(false)} />;
}
