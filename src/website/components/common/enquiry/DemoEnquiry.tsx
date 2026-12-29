"use client";

import { useEffect, useState, type ComponentType } from "react";
import type { EnquiryDialogProps } from "@/website/components/common/enquiry/EnquiryDialog";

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

/**
 * Turns every "Schedule a demo" link into a dialog trigger. Listens once on the window, in the capture phase,
 * so it works for links anywhere on the page, and costs the first page load almost nothing. Modified clicks
 * (new tab and so on) keep the plain link, which lands on the contact form.
 */
export function DemoEnquiry({ triggerHref }: { triggerHref: string }) {
  const [Dialog, setDialog] = useState<Dialog | null>(null);
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const selector = `a[href="${triggerHref}"]`;
    const find = (target: EventTarget | null) => (target instanceof Element ? target.closest<HTMLElement>(selector) : null);

    const warm = (event: Event) => {
      if (find(event.target)) loadDialog().catch(() => undefined);
    };
    const click = (event: MouseEvent) => {
      const link = find(event.target);
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      // If the download fails, fall back to the link itself.
      loadDialog().then(
        (component) => {
          setDialog(() => component);
          setTrigger(link);
          setOpen(true);
        },
        () => window.location.assign(link.getAttribute("href") ?? triggerHref),
      );
    };

    window.addEventListener("click", click, true);
    window.addEventListener("pointerover", warm, { passive: true });
    window.addEventListener("focusin", warm);
    return () => {
      window.removeEventListener("click", click, true);
      window.removeEventListener("pointerover", warm);
      window.removeEventListener("focusin", warm);
    };
  }, [triggerHref]);

  if (!Dialog || !trigger) return null;
  return <Dialog trigger={trigger} open={open} onClose={() => setOpen(false)} />;
}
