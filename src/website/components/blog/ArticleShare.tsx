"use client";

import { useEffect, useRef, useState } from "react";

interface ArticleShareProps {
  title: string;
  labels: { copyLink: string; copied: string; share: string };
}

const action =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-pill border px-5 text-[12px] tracking-[1px] uppercase transition-[background-color,border-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy motion-reduce:transition-none";

/**
 * Copy link and Share. Share opens the system share sheet where there is one (phones, Safari, Edge), and
 * otherwise copies the link, so both buttons always do something useful.
 */
export function ArticleShare({ title, labels }: ArticleShareProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard can be blocked (insecure origin, denied permission); leave the button as it was.
    }
  }

  async function share() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url: window.location.href });
      } catch {
        // Dismissing the share sheet rejects; nothing to do.
      }
      return;
    }
    await copy();
  }

  return (
    <div className="flex flex-wrap gap-2.5">
      <button
        type="button"
        onClick={() => void copy()}
        className={`${action} ${copied ? "border-brand-red bg-red-tint text-brand-red-text" : "border-(--figma-stat-border) bg-white text-ink hover:border-brand-red"}`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
          {copied ? (
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          ) : (
            <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
          )}
        </svg>
        {copied ? labels.copied : labels.copyLink}
      </button>
      <button
        type="button"
        onClick={() => void share()}
        className={`${action} border-navy bg-navy text-white hover:border-brand-action hover:bg-brand-action`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
          <path d="M12 3.5v11M7.5 8 12 3.5 16.5 8M5 12.5v6A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-6" />
        </svg>
        {labels.share}
      </button>
      <p className="sr-only" aria-live="polite">
        {copied ? labels.copied : ""}
      </p>
    </div>
  );
}
