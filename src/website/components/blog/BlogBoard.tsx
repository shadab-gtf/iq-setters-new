"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Pagination } from "@/website/components/blog/Pagination";
import { FilterPills, type FilterOption } from "@/website/components/common/filters/FilterPills";
import { liftAway } from "@/website/lib/motion/filter-transition";

const ALL = "all";
const riseEasing = "cubic-bezier(0.22, 1, 0.36, 1)";

export interface BlogBoardItem {
  slug: string;
  topic: string;
  /** The server-rendered card. */
  card: ReactNode;
}

interface BlogBoardProps {
  heading: ReactNode;
  topics: readonly FilterOption[];
  allLabel: string;
  items: readonly BlogBoardItem[];
  perPage: number;
  emptyMessage: string;
  /** Id of the element to bring into view when the page changes. */
  anchorId: string;
  /** The list page's path, for the page links. */
  basePath: string;
}

interface View {
  topic: string;
  page: number;
}

/** The query string for a view, leaving out the defaults so page one of everything is just /blogs. */
export function viewQuery({ topic, page }: View) {
  const params = new URLSearchParams();
  if (topic !== ALL) params.set("topic", topic);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `?${query}` : "";
}

/**
 * Article grid with topic filters and numbered pages. Changing either lifts the current cards away, then the
 * new set rises in; the view is mirrored in the address bar so it can be shared and survives a reload.
 */
export function BlogBoard({ heading, topics, allLabel, items, perPage, emptyMessage, anchorId, basePath }: BlogBoardProps) {
  const filters = [{ id: ALL, label: allLabel }, ...topics];
  const [active, setActive] = useState(ALL);
  const [view, setView] = useState<View>({ topic: ALL, page: 1 });
  const gridRef = useRef<HTMLUListElement>(null);
  const run = useRef(0);
  const entering = useRef(false);

  const matching = items.filter((item) => view.topic === ALL || item.topic === view.topic);
  const pageCount = Math.max(1, Math.ceil(matching.length / perPage));
  const visible = matching.slice((view.page - 1) * perPage, view.page * perPage);

  // Restore a shared or reloaded view. The page itself is static, so the query is read after hydration.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const topic = params.get("topic");
    const known = topic && topics.some((option) => option.id === topic) ? topic : ALL;
    const count = Math.max(1, Math.ceil(items.filter((item) => known === ALL || item.topic === known).length / perPage));
    const page = Math.min(count, Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1));
    if (known === ALL && page === 1) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
    setActive(known);
    setView({ topic: known, page });
  }, [items, perPage, topics]);

  useLayoutEffect(() => {
    if (!entering.current) return;
    entering.current = false;
    const cards = gridRef.current?.querySelectorAll<HTMLElement>("[data-blog-card]") ?? [];
    cards.forEach((card, index) => {
      for (const animation of card.getAnimations()) animation.cancel();
      card.style.animation = "none";
      card.style.opacity = "";
      card.style.transform = "";
      card.animate([{ opacity: 0, transform: "translate3d(0, 24px, 0)" }, { opacity: 1, transform: "none" }], {
        duration: 680,
        delay: index * 80,
        easing: riseEasing,
        fill: "backwards",
      });
    });
  }, [view]);

  async function show(next: View, bringIntoView: boolean) {
    if (next.topic === view.topic && next.page === view.page) return;
    setActive(next.topic);
    const current = ++run.current;
    const grid = gridRef.current;
    const animated = grid ? await liftAway([...grid.querySelectorAll<HTMLElement>("[data-blog-card]")]) : false;
    if (current !== run.current) return;

    if (bringIntoView) {
      const anchor = document.getElementById(anchorId);
      if (anchor && anchor.getBoundingClientRect().top < 0) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        anchor.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    }
    entering.current = animated;
    setView(next);
    history.replaceState(history.state, "", `${window.location.pathname}${viewQuery(next)}`);
  }

  const topicLabel = filters.find((filter) => filter.id === view.topic)?.label ?? "";
  const first = matching.length === 0 ? 0 : (view.page - 1) * perPage + 1;
  const last = Math.min(matching.length, view.page * perPage);

  return (
    <>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        {heading}
        <FilterPills
          filters={filters}
          active={active}
          onSelect={(topic) => void show({ topic, page: 1 }, false)}
          label="Filter articles by topic"
          className="lg:-mb-1"
        />
      </div>

      <ul ref={gridRef} role="list" className="mt-[clamp(32px,3.6vw,52px)] grid gap-x-[clamp(20px,2.5vw,36px)] gap-y-[clamp(40px,4.4vw,64px)] md:grid-cols-2">
        {visible.map((item) => (
          <li key={item.slug} data-blog-card data-rise-reveal>
            {item.card}
          </li>
        ))}
        {visible.length === 0 && (
          <li data-blog-card className="rounded-[var(--figma-radius-20)] border border-dashed border-(--figma-stat-border) p-10 text-center text-[15px] font-light text-muted md:col-span-2">
            {emptyMessage}
          </li>
        )}
      </ul>

      {pageCount > 1 && (
        <Pagination
          page={view.page}
          pageCount={pageCount}
          hrefFor={(page) => `${basePath}${viewQuery({ topic: view.topic, page })}`}
          onSelect={(page) => void show({ topic: view.topic, page }, true)}
          className="mt-[clamp(48px,5vw,72px)]"
        />
      )}

      <p className="sr-only" aria-live="polite">
        {matching.length === 0
          ? emptyMessage
          : `Showing articles ${first} to ${last} of ${matching.length}${view.topic === ALL ? "" : ` in ${topicLabel}`}, page ${view.page} of ${pageCount}`}
      </p>
    </>
  );
}
