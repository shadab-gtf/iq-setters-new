"use client";

import type { MouseEvent } from "react";
import { cx } from "@/website/components/common/forms/controlStyles";

interface PaginationProps {
  page: number;
  pageCount: number;
  /** A real address for each page, so links work without JavaScript and can be opened in a new tab. */
  hrefFor: (page: number) => string;
  onSelect: (page: number) => void;
  className?: string;
}

/** Page numbers with one neighbour either side of the current page, plus the first and last, gaps shown as … */
function pageItems(page: number, count: number): (number | "gap")[] {
  const pages = new Set([1, count, page - 1, page, page + 1].filter((n) => n >= 1 && n <= count));
  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.flatMap((n, index): (number | "gap")[] => (index > 0 && n - sorted[index - 1] > 1 ? ["gap", n] : [n]));
}

const step =
  "grid size-11 place-items-center rounded-full border text-[15px] transition-[background-color,border-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy motion-reduce:transition-none";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
      <path d={direction === "left" ? "M19.5 12h-15M10.5 6l-6 6 6 6" : "M4.5 12h15M13.5 6l6 6-6 6"} />
    </svg>
  );
}

export function Pagination({ page, pageCount, hrefFor, onSelect, className }: PaginationProps) {
  function link(target: number) {
    return {
      href: hrefFor(target),
      onClick: (event: MouseEvent<HTMLAnchorElement>) => {
        // Let modified clicks open a new tab as usual.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        onSelect(target);
      },
    };
  }

  const edge = (target: number, direction: "left" | "right", label: string) =>
    target < 1 || target > pageCount ? (
      <span aria-hidden="true" className={cx(step, "border-(--figma-stat-border) text-ink/25")}>
        <Chevron direction={direction} />
      </span>
    ) : (
      <a {...link(target)} aria-label={label} className={cx(step, "border-(--figma-stat-border) text-ink hover:border-brand-red hover:text-brand-red-text")}>
        <Chevron direction={direction} />
      </a>
    );

  return (
    <nav aria-label="Article pages" className={cx("flex items-center justify-center gap-2 sm:gap-3", className)}>
      {edge(page - 1, "left", "Previous page")}
      <ol role="list" className="flex items-center gap-1.5 sm:gap-2">
        {pageItems(page, pageCount).map((item, index) =>
          item === "gap" ? (
            <li key={`gap-${index}`} aria-hidden="true" className="grid w-6 place-items-center text-muted">
              …
            </li>
          ) : (
            <li key={item}>
              <a
                {...link(item)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={cx(
                  step,
                  "border-transparent text-ink hover:border-(--figma-stat-border) aria-[current]:border-navy aria-[current]:bg-navy aria-[current]:text-white",
                )}
              >
                {item}
              </a>
            </li>
          ),
        )}
      </ol>
      {edge(page + 1, "right", "Next page")}
    </nav>
  );
}
