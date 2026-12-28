"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { CareersIcon } from "@/website/components/careers/CareersIcon";
import { buttonClassName } from "@/website/components/common/buttons/buttonStyles";
import type { OpenRole, RoleDetailLabels } from "@/website/types/careers";

const sheetEasing = "cubic-bezier(0.22, 1, 0.36, 1)";

interface RoleSheetProps {
  role: OpenRole | null;
  department: string;
  labels: RoleDetailLabels;
  /** Whether the sheet should be showing; the role stays set while it slides away. */
  open: boolean;
  onClose: () => void;
  /** Runs once the sheet has fully gone and the page is interactive again. */
  onClosed: () => void;
  onApply: (roleId: string) => void;
}

/**
 * Full-screen job description that rises from the bottom. A native modal dialog keeps focus inside, closes on
 * Escape and makes the page behind it inert; the slide in and out runs on the Web Animations API.
 */
export function RoleSheet({ role, department, labels, open, onClose, onClosed, onApply }: RoleSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closedRef = useRef(onClosed);
  useLayoutEffect(() => {
    closedRef.current = onClosed;
  });
  const titleId = role ? `role-sheet-${role.id}` : undefined;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const panel = panelRef.current;
    if (!dialog || !panel) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
      document.documentElement.dataset.sheetOpen = "";
      if (!reduce) {
        panel.animate([{ transform: "translate3d(0, 100%, 0)" }, { transform: "none" }], { duration: 720, easing: sheetEasing });
        dialog.animate([{ backgroundColor: "rgb(0 35 75 / 0)" }, { backgroundColor: "rgb(0 35 75 / 0.35)" }], { duration: 500, easing: "ease-out" });
      }
      return;
    }

    if (!open && dialog.open) {
      const finish = () => {
        dialog.close();
        delete document.documentElement.dataset.sheetOpen;
        closedRef.current();
      };
      if (reduce) return finish();
      const slide = panel.animate([{ transform: "none" }, { transform: "translate3d(0, 100%, 0)" }], {
        duration: 520,
        easing: "cubic-bezier(0.55, 0, 0.75, 0.2)",
        fill: "forwards",
      });
      dialog.animate([{ backgroundColor: "rgb(0 35 75 / 0.35)" }, { backgroundColor: "rgb(0 35 75 / 0)" }], { duration: 520, fill: "forwards" });
      slide.finished.then(() => {
        finish();
        for (const animation of [...panel.getAnimations(), ...dialog.getAnimations()]) animation.cancel();
      }, finish);
    }
  }, [open]);

  // Leaving the page with the sheet up must not leave the document locked.
  useEffect(() => () => void delete document.documentElement.dataset.sheetOpen, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-x-hidden overflow-y-auto overscroll-contain bg-[rgb(0_35_75/0.35)] p-0 text-ink backdrop:bg-transparent"
    >
      <div ref={panelRef} className="min-h-dvh bg-white will-change-transform">
        {role && (
          <>
            <div className="sticky top-0 z-10 border-b border-(--figma-stat-border) bg-white/90 backdrop-blur-md">
              <div className="mx-auto flex h-16 w-[min(calc(100%-var(--figma-gutter)*2),1200px)] items-center justify-between gap-4 lg:h-20">
                <span className="flex min-w-0 items-center gap-3 text-[12px]/4 tracking-[1px] uppercase">
                  <span className="shrink-0 rounded-pill bg-red-tint px-2.5 py-1 text-brand-red-text">{department}</span>
                  <span className="truncate text-muted">{labels.cue}</span>
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={labels.close}
                  className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-(--figma-stat-border) bg-white transition-[border-color,rotate] duration-300 hover:rotate-90 hover:border-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy motion-reduce:transition-none motion-reduce:hover:rotate-0"
                >
                  <CareersIcon name="close" className="size-5" />
                </button>
              </div>
            </div>

            <div className="mx-auto w-[min(calc(100%-var(--figma-gutter)*2),1200px)] pt-[clamp(32px,5vw,72px)] pb-28 lg:pb-[clamp(64px,7vw,104px)]">
              <h2 id={titleId} className="text-[clamp(36px,5vw,72px)]/[1.05] font-normal tracking-[-0.02em] text-ink">
                {role.title}
              </h2>
              <ul role="list" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px]/6 font-light text-muted">
                <li className="flex items-center gap-2">
                  <CareersIcon name="location" className="size-4.5 shrink-0" strokeWidth={1.5} />
                  {role.location}
                </li>
                <li className="flex items-center gap-2">
                  <CareersIcon name="briefcase" className="size-4.5 shrink-0" strokeWidth={1.5} />
                  {role.experience}
                </li>
                <li className="flex items-center gap-2">
                  <CareersIcon name="clock" className="size-4.5 shrink-0" strokeWidth={1.5} />
                  {role.type}
                </li>
              </ul>

              <div className="mt-[clamp(32px,4.5vw,64px)] grid gap-12 border-t border-(--figma-stat-border) pt-[clamp(32px,4vw,56px)] lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-[clamp(48px,6vw,96px)]">
                <div className="min-w-0">
                  <div className="space-y-5 text-[clamp(18px,1.5vw,22px)]/[1.5] font-light text-ink">
                    {role.details.about.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <RoleList title={labels.responsibilities} items={role.details.responsibilities} />
                  <RoleList title={labels.requirements} items={role.details.requirements} />
                  {role.details.niceToHave && <RoleList title={labels.niceToHave} items={role.details.niceToHave} quiet />}
                </div>

                <aside className="lg:sticky lg:top-28 lg:self-start">
                  <div className="rounded-[var(--figma-radius-20)] bg-page p-6 lg:p-8">
                    <h3 className="text-[13px]/5 tracking-[1px] text-muted uppercase">{labels.summaryTitle}</h3>
                    <dl className="mt-4 divide-y divide-(--figma-stat-border) text-[15px]/6">
                      {[
                        [labels.location, role.location],
                        [labels.experience, role.experience],
                        [labels.type, role.type],
                      ].map(([term, value]) => (
                        <div key={term} className="flex justify-between gap-4 py-3">
                          <dt className="font-light text-muted">{term}</dt>
                          <dd className="text-right text-ink">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <button
                      type="button"
                      onClick={() => onApply(role.id)}
                      className={buttonClassName("primary", "mt-6 hidden w-full lg:inline-flex")}
                    >
                      {labels.apply}
                      <CareersIcon name="arrow" className="size-4 shrink-0 transition-transform duration-200 group-hover/button:translate-x-0.5 motion-reduce:transition-none" />
                    </button>
                  </div>

                  <div className="mt-6 rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) p-6 lg:p-8">
                    <h3 className="text-[13px]/5 tracking-[1px] text-muted uppercase">{labels.perksTitle}</h3>
                    <ul role="list" className="mt-4 space-y-3 text-[15px]/6 font-light text-ink">
                      {labels.perks.map((perk) => (
                        <li key={perk} className="flex gap-3">
                          <CareersIcon name="check" className="mt-1 size-4 shrink-0 text-brand-red" strokeWidth={2} />
                          {perk}
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              </div>
            </div>

            {/* On small screens the apply action stays in reach at the bottom of the sheet. */}
            <div className="sticky bottom-0 border-t border-(--figma-stat-border) bg-white/90 p-4 backdrop-blur-md lg:hidden">
              <button type="button" onClick={() => onApply(role.id)} className={buttonClassName("primary", "w-full")}>
                {labels.apply}
                <CareersIcon name="arrow" className="size-4 shrink-0" />
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

function RoleList({ title, items, quiet = false }: { title: string; items: readonly string[]; quiet?: boolean }) {
  return (
    <section className="mt-[clamp(36px,4vw,56px)]">
      <h3 className="text-[clamp(22px,2vw,28px)]/[1.25] font-normal tracking-[-0.01em] text-ink">{title}</h3>
      <ul role="list" className="mt-5 space-y-3.5 text-[16px]/[1.6] font-light text-ink lg:text-[17px]">
        {items.map((item) => (
          <li key={item} className="flex gap-3.5">
            <span
              aria-hidden="true"
              className={`mt-[0.6em] size-1.5 shrink-0 rounded-full ${quiet ? "bg-muted" : "bg-brand-red"}`}
            />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
