"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";

interface ContentsEntry {
  id: string;
  title: string;
}

const number = (index: number) => String(index + 1).padStart(2, "0");

/**
 * The numbered contents list beside a legal document. It follows the scroll (a red marker slides to the
 * section you are reading), and a click glides to that section and updates the address for sharing.
 */
export function LegalContents({ label, entries }: { label: string; entries: readonly ContentsEntry[] }) {
  const [active, setActive] = useState(entries[0]?.id ?? "");
  const listRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const jumping = useRef(0);
  const ids = entries.map((entry) => entry.id).join(",");

  // The section whose top has passed the upper third of the screen is the current one.
  useEffect(() => {
    const sections = ids
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (found) => {
        if (performance.now() < jumping.current) return;
        const hit = found.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [ids]);

  // Slide the marker beside the current entry; re-measure when the list reflows.
  useLayoutEffect(() => {
    const list = listRef.current;
    const bar = barRef.current;
    if (!list || !bar) return;
    function place() {
      const item = list!.querySelector<HTMLElement>('[aria-current="true"]')?.parentElement;
      if (!item) return;
      bar!.style.opacity = "1";
      bar!.style.height = `${item.offsetHeight}px`;
      bar!.style.transform = `translate3d(0, ${item.offsetTop}px, 0)`;
    }
    place();
    const resize = new ResizeObserver(place);
    resize.observe(list);
    return () => resize.disconnect();
  }, [active]);

  function jump(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    setActive(id);
    // Hold the scroll-follow off while the page glides there, so the marker doesn't flicker through entries.
    jumping.current = event.timeStamp + 900;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    // Move focus with the view so keyboard and screen reader users continue from the section they chose.
    target.focus({ preventScroll: true });
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <nav aria-labelledby="legal-contents-label" data-rise-reveal className="min-w-0">
      <div className="lg:sticky lg:top-32">
        <p id="legal-contents-label" className="text-[12px]/4 tracking-[0.5px] text-brand-red-text uppercase">
          {label}
        </p>
        <ol
          ref={listRef}
          role="list"
          className="relative mt-[clamp(16px,1.6vw,24px)] grid border-l-2 border-(--figma-stat-border) sm:grid-cols-2 sm:max-lg:border-l-0 lg:block"
        >
          <span
            ref={barRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -left-0.5 w-0.5 bg-brand-red opacity-0 transition-[transform,height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:max-lg:hidden"
          />
          {entries.map((entry, index) => (
            <li key={entry.id}>
              <a
                href={`#${entry.id}`}
                aria-current={entry.id === active || undefined}
                onClick={(event) => jump(event, entry.id)}
                className="group/entry flex items-baseline gap-4 rounded-sm px-[22px] py-3 text-[15px]/6 font-light text-muted transition-colors duration-300 hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy aria-[current]:text-ink motion-reduce:transition-none sm:max-lg:aria-[current]:text-brand-red-text"
              >
                <span aria-hidden="true" className="w-5 shrink-0 text-[13px] tabular-nums transition-colors duration-300 group-aria-[current]/entry:text-brand-red-text">
                  {number(index)}
                </span>
                <span>{entry.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
