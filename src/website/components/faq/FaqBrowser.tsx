"use client";

import { Fragment, useDeferredValue, useEffect, useLayoutEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { FaqAccordion } from "@/website/components/faq/FaqAccordion";
import type { FaqBrowserContent, FaqCategory } from "@/website/types/faqPage";

const normalize = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Wraps each search term found in the text in a <mark>. */
function highlight(text: string, terms: readonly string[]): ReactNode {
  if (terms.length === 0) return text;
  const parts = text.split(new RegExp(`(${terms.map(escape).join("|")})`, "gi"));
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark key={index} className="rounded-[3px] bg-red-tint px-0.5 text-brand-red-text">
        {part}
      </mark>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

function filterCategories(categories: readonly FaqCategory[], terms: readonly string[]) {
  if (terms.length === 0) return categories;
  return categories
    .map((category) => ({
      ...category,
      // Every term must appear somewhere in the question, the answer or the topic name.
      items: category.items.filter((item) => {
        const haystack = normalize(`${item.question} ${item.answer} ${category.title}`);
        return terms.every((term) => haystack.includes(term));
      }),
    }))
    .filter((category) => category.items.length > 0);
}

function scrollToElement(element: Element | null) {
  if (!element) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/**
 * The FAQ page body: a search that filters the questions as you type (highlighting the words it matched),
 * a topic list that follows your scroll and jumps to a topic, and the questions grouped by topic.
 */
export function FaqBrowser({ content, contactId }: { content: FaqBrowserContent; contactId: string }) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const terms = normalize(deferred).split(/\s+/).filter(Boolean);
  const results = filterCategories(content.categories, terms);
  const total = results.reduce((sum, category) => sum + category.items.length, 0);
  const searching = terms.length > 0;
  const visibleIds = results.map((category) => category.id).join(",");

  const [active, setActive] = useState(content.categories[0]?.id ?? "");
  const [interacted, setInteracted] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const jumping = useRef(0);
  const current = results.some((category) => category.id === active) ? active : (results[0]?.id ?? "");

  // Follow the scroll: the topic whose heading has passed the upper third of the screen is the current one.
  useEffect(() => {
    const sections = [...(listRef.current?.querySelectorAll<HTMLElement>("[data-faq-category]") ?? [])];
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (performance.now() < jumping.current) return;
        const hit = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive((hit.target as HTMLElement).id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [visibleIds]);

  // Slide the red marker beside the current topic (desktop list only).
  useLayoutEffect(() => {
    const nav = navRef.current;
    const bar = barRef.current;
    if (!nav || !bar) return;
    function place() {
      const link = nav!.querySelector<HTMLElement>('[aria-current="true"]');
      if (!link) {
        bar!.style.opacity = "0";
        return;
      }
      const item = link.parentElement!;
      bar!.style.opacity = "1";
      bar!.style.height = `${item.offsetHeight}px`;
      bar!.style.transform = `translate3d(0, ${item.offsetTop}px, 0)`;
    }
    place();
    const resize = new ResizeObserver(place);
    resize.observe(nav);
    return () => resize.disconnect();
  }, [current, visibleIds]);

  function jump(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    setActive(id);
    // Hold the scroll-follow off while the page glides there, so the marker doesn't flicker through topics.
    jumping.current = event.timeStamp + 900;
    scrollToElement(document.getElementById(id));
    history.replaceState(null, "", `#${id}`);
  }

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setInteracted(true);
    scrollToElement(listRef.current);
  }

  function change(value: string) {
    setQuery(value);
    setInteracted(true);
  }

  const status = searching ? `${total} ${total === 1 ? "question matches" : "questions match"} \u201c${deferred.trim()}\u201d` : "";
  // After the first search, sections that come and go skip the page-load intro.
  const settled = interacted ? { animation: "none" } : undefined;

  return (
    <div className="site-container grid gap-y-[clamp(32px,5vw,80px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
      <form role="search" onSubmit={search} data-rise-reveal className="lg:col-start-2">
        <label htmlFor="faq-search" className="sr-only">
          {content.searchLabel}
        </label>
        <div className="flex max-w-[810px] items-center gap-2 rounded-pill border border-(--figma-stat-border) bg-white p-1 pl-5 transition-[border-color,box-shadow] duration-200 focus-within:border-navy focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--figma-navy)_12%,transparent)] hover:border-[#9a9a9a] sm:pl-6 motion-reduce:transition-none">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0 fill-none stroke-muted stroke-[1.6]">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" strokeLinecap="round" />
          </svg>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(event) => change(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && query) {
                event.preventDefault();
                change("");
              }
            }}
            placeholder={content.searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
            aria-describedby="faq-search-status"
            className="h-12 min-w-0 flex-1 bg-transparent text-[clamp(15px,1.25vw,18px)] font-light tracking-[0.01em] text-ink outline-none placeholder:text-muted placeholder:text-ellipsis sm:h-14 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                change("");
                document.getElementById("faq-search")?.focus();
              }}
              className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-page hover:text-ink focus-visible:outline-2 focus-visible:outline-navy"
            >
              <span className="sr-only">Clear search</span>
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 fill-none stroke-current stroke-[1.6]">
                <path d="m3.5 3.5 9 9m0-9-9 9" strokeLinecap="round" />
              </svg>
            </button>
          )}
          <button
            type="submit"
            className="group/button inline-flex h-12 shrink-0 cursor-pointer items-center gap-3 rounded-pill bg-brand-action px-4 text-[13px] tracking-[0.5px] text-white uppercase transition-colors duration-200 hover:bg-brand-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:h-14 sm:px-[clamp(28px,4vw,62px)] motion-reduce:transition-none"
          >
            <span className="max-sm:sr-only">{content.searchAction}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-2 transition-transform duration-200 group-hover/button:translate-x-0.5 motion-reduce:transition-none">
              <path d="M4.5 12h15M13.5 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <p id="faq-search-status" role="status" className="sr-only">
          {status}
        </p>
      </form>

      <nav aria-label={content.navLabel} data-rise-reveal className="min-w-0 lg:col-start-1 lg:row-start-2">
        <div className="lg:sticky lg:top-32">
          <ul
            ref={navRef}
            role="list"
            className="relative -mx-1 flex gap-2 overflow-x-auto px-1 py-1 max-lg:mx-[calc(var(--figma-gutter)*-1)] max-lg:px-(--figma-gutter) lg:m-0 lg:block lg:overflow-visible lg:border-l-2 lg:border-(--figma-stat-border) lg:p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <span
              ref={barRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 -left-0.5 hidden w-0.5 bg-brand-red opacity-0 transition-[transform,height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block motion-reduce:transition-none"
            />
            {content.categories.map((category) => {
              const shown = results.some((result) => result.id === category.id);
              const isCurrent = shown && category.id === current;
              return (
                <li key={category.id} className="shrink-0">
                  {shown ? (
                    <a
                      href={`#${category.id}`}
                      aria-current={isCurrent || undefined}
                      onClick={(event) => jump(event, category.id)}
                      className="block rounded-pill border border-(--figma-stat-border) px-4 py-2 text-[14px]/6 font-light whitespace-nowrap text-muted transition-colors duration-300 hover:text-ink aria-[current]:border-brand-red aria-[current]:text-brand-red-text focus-visible:outline-2 focus-visible:outline-navy lg:rounded-none lg:border-0 lg:px-[22px] lg:py-3.5 lg:text-[15px]"
                    >
                      {category.title}
                    </a>
                  ) : (
                    <span className="block px-4 py-2 text-[14px]/6 font-light whitespace-nowrap text-muted/50 lg:px-[22px] lg:py-3.5 lg:text-[15px]">
                      {category.title}
                      <span className="sr-only"> (no matching questions)</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <div ref={listRef} className="min-w-0 scroll-mt-28! lg:col-start-2 lg:row-start-2">
        {results.map((category, index) => (
          <section
            key={category.id}
            id={category.id}
            data-faq-category
            data-rise-reveal
            style={settled}
            aria-labelledby={`${category.id}-heading`}
            className="scroll-mt-28! not-first:mt-[clamp(56px,6vw,88px)]"
          >
            <h2 id={`${category.id}-heading`} className="text-[clamp(28px,2.6vw,36px)]/[1.2] font-normal tracking-[-0.02em] text-ink">
              {highlight(category.title, terms)}
            </h2>
            <FaqAccordion
              group={`faq-${category.id}`}
              defaultOpen={index === 0 && !searching ? 0 : null}
              className="mt-[clamp(20px,2.2vw,30px)]"
              items={category.items.map((item) => ({ id: item.question, question: highlight(item.question, terms), answer: highlight(item.answer, terms) }))}
            />
          </section>
        ))}

        {results.length === 0 && (
          <div className="rounded-[var(--figma-radius-20)] border border-dashed border-(--figma-stat-border) px-[clamp(24px,4vw,48px)] py-[clamp(40px,5vw,64px)] text-center">
            <p className="text-[clamp(20px,1.8vw,24px)]/[1.3] font-normal tracking-[-0.01em] text-ink">{content.noResults.title}</p>
            <p className="mx-auto mt-3 max-w-[440px] text-[15px]/6 font-light text-muted">{content.noResults.description}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  change("");
                  document.getElementById("faq-search")?.focus();
                }}
                className="cursor-pointer rounded-pill border border-(--figma-stat-border) px-5 py-2.5 text-[13px] tracking-[0.5px] text-ink uppercase transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-navy"
              >
                Clear search
              </button>
              <a
                href={`#${contactId}`}
                className="rounded-pill px-5 py-2.5 text-[13px] tracking-[0.5px] text-brand-red-text uppercase transition-colors hover:bg-red-tint focus-visible:outline-2 focus-visible:outline-navy"
              >
                Ask us instead
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
