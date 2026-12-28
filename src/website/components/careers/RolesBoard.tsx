"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { CareersIcon } from "@/website/components/careers/CareersIcon";
import { RoleSheet } from "@/website/components/careers/RoleSheet";
import { useRoleSelection } from "@/website/components/careers/RoleSelection";
import { FilterPills } from "@/website/components/common/filters/FilterPills";
import { liftAway } from "@/website/lib/motion/filter-transition";
import { OPEN_ROLE } from "@/website/services/careers/application";
import type { RolesContent } from "@/website/types/careers";

const ALL = "all";
const riseEasing = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Open roles with team filters. A change lifts the current cards away, then the new set rises in one after
 * another. A card opens its full job description; applying from there (or from the open-application card)
 * picks the role in the form below and scrolls to it.
 */
export function RolesBoard({ content, heading }: { content: RolesContent; heading: ReactNode }) {
  const { applyFor } = useRoleSelection();
  const filters = [{ id: ALL, label: content.allLabel }, ...content.departments];
  const departments = new Map(content.departments.map((department) => [department.id, department.label]));
  const [active, setActive] = useState(ALL);
  const [shown, setShown] = useState(ALL);
  const gridRef = useRef<HTMLUListElement>(null);
  const run = useRef(0);
  const entering = useRef(false);
  const [sheetRole, setSheetRole] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  function openRole(id: string) {
    opener.current = document.activeElement as HTMLElement | null;
    setSheetRole(id);
    setSheetOpen(true);
  }

  const pendingApply = useRef<string | null>(null);

  function applyFromSheet(id: string) {
    pendingApply.current = id;
    setSheetOpen(false);
  }

  // The page is inert until the dialog has gone, so focus and scrolling wait for it.
  function sheetClosed() {
    const apply = pendingApply.current;
    pendingApply.current = null;
    if (apply) applyFor(apply);
    else opener.current?.focus({ preventScroll: true });
  }

  const sheet = content.roles.find((role) => role.id === sheetRole) ?? null;

  const visible = content.roles.filter((role) => shown === ALL || role.department === shown);

  useLayoutEffect(() => {
    if (!entering.current) return;
    entering.current = false;
    const cards = gridRef.current?.querySelectorAll<HTMLElement>("[data-role-card]") ?? [];
    cards.forEach((card, index) => {
      // A card that stays in the new set still holds the lift-away; drop it, and the scroll reveal, before paint.
      for (const animation of card.getAnimations()) animation.cancel();
      card.style.animation = "none";
      card.style.opacity = "";
      card.style.transform = "";
      card.animate([{ opacity: 0, transform: "translate3d(0, 18px, 0)" }, { opacity: 1, transform: "none" }], {
        duration: 620,
        delay: index * 70,
        easing: riseEasing,
        fill: "backwards",
      });
    });
  }, [shown]);

  async function select(id: string) {
    if (id === active) return;
    setActive(id);
    const current = ++run.current;
    const grid = gridRef.current;
    const animated = grid ? await liftAway([...grid.querySelectorAll<HTMLElement>("[data-role-card]")]) : false;
    if (current !== run.current) return;
    entering.current = animated;
    setShown(id);
  }

  const activeLabel = filters.find((filter) => filter.id === shown)?.label ?? "";

  return (
    <>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        {heading}
        <FilterPills filters={filters} active={active} onSelect={(id) => void select(id)} label="Filter open roles by team" className="lg:-mb-1" />
      </div>

      <ul ref={gridRef} role="list" className="mt-[clamp(28px,3vw,40px)] grid gap-4 md:grid-cols-2 lg:gap-5">
        {visible.map((role) => (
          <li
            key={role.id}
            data-role-card
            data-rise-reveal
            className="group/role relative flex flex-col rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) bg-white p-[clamp(20px,2.3vw,32px)] transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-brand-red hover:shadow-[0_18px_40px_-28px_rgb(0_0_0/0.25)] has-focus-visible:border-brand-red has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-navy motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span className="flex items-center justify-between gap-4">
              <span className="rounded-pill bg-red-tint px-2.5 py-1 text-[11px]/4 tracking-[0.5px] text-brand-red-text uppercase">
                {departments.get(role.department)}
              </span>
              <span aria-hidden="true" className="flex items-center gap-3 text-ink">
                {/* The cue draws out leftwards from the arrow on hover; touch screens always show it. */}
                <span className="text-[12px]/4 tracking-[1px] whitespace-nowrap text-brand-red-text uppercase opacity-0 [clip-path:inset(0_0_0_100%)] transition-[clip-path,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/role:opacity-100 group-hover/role:[clip-path:inset(0)] group-has-focus-visible/role:opacity-100 group-has-focus-visible/role:[clip-path:inset(0)] motion-reduce:transition-none [@media(hover:none)]:opacity-100 [@media(hover:none)]:[clip-path:none]">
                  {content.detail.cue}
                </span>
                <CareersIcon name="arrow" className="size-5 shrink-0 transition-[translate,color] duration-300 group-hover/role:translate-x-1 group-hover/role:text-brand-red motion-reduce:transition-none [@media(hover:none)]:text-brand-red" />
              </span>
            </span>
            <h3 className="mt-4 text-[clamp(24px,2.4vw,32px)]/[1.2] font-normal tracking-[-0.01em] text-ink">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => openRole(role.id)}
                className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-[var(--figma-radius-20)] after:content-['']"
              >
                {role.title}
                <span className="sr-only">, {content.detail.cue}</span>
              </button>
            </h3>
            <span className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-5 text-[13px]/5 font-light text-muted">
              <span className="flex items-center gap-2">
                <CareersIcon name="location" className="size-4 shrink-0" strokeWidth={1.5} />
                {role.location}
              </span>
              <span className="flex items-center gap-2">
                <CareersIcon name="briefcase" className="size-4 shrink-0" strokeWidth={1.5} />
                {role.experience}
              </span>
            </span>
          </li>
        ))}

        {visible.length === 0 && (
          <li data-role-card className="grid place-items-center rounded-[var(--figma-radius-20)] border border-dashed border-(--figma-stat-border) p-8 text-center text-[15px] font-light text-muted">
            {content.emptyMessage}
          </li>
        )}

        <li data-role-card data-rise-reveal className="flex flex-col justify-center rounded-[var(--figma-radius-20)] bg-page p-[clamp(20px,2.3vw,32px)]">
          <h3 className="text-[clamp(24px,2.4vw,32px)]/[1.2] font-normal tracking-[-0.01em] text-ink">{content.openApplication.title}</h3>
          <p className="mt-4 text-[15px]/6 font-light text-muted">{content.openApplication.description}</p>
          <button
            type="button"
            onClick={() => applyFor(OPEN_ROLE)}
            className="group/open mt-3 inline-flex cursor-pointer items-center gap-2 self-start rounded-sm py-1 text-[13px] tracking-[1px] text-brand-red-text uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            {content.openApplication.action}
            <CareersIcon name="arrow" className="size-4 transition-transform duration-300 group-hover/open:translate-x-1 motion-reduce:transition-none" />
          </button>
        </li>
      </ul>
      <RoleSheet
        role={sheet}
        department={sheet ? (departments.get(sheet.department) ?? "") : ""}
        labels={content.detail}
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onClosed={sheetClosed}
        onApply={applyFromSheet}
      />
      <p className="sr-only" aria-live="polite">
        {shown === ALL ? `${visible.length} open roles` : `${visible.length} open ${visible.length === 1 ? "role" : "roles"} in ${activeLabel}`}
      </p>
    </>
  );
}
