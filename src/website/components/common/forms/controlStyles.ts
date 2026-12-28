/**
 * Shared look for every text-like control (input, select, textarea). The error state keys off `aria-invalid`,
 * which the Field sets, so a control never needs its own error prop.
 */
export const controlBase =
  "block w-full min-w-0 rounded-[var(--figma-radius-10)] border border-(--figma-stat-border) bg-white px-[18px] text-[15px] font-normal text-ink transition-[border-color,box-shadow] duration-200 outline-none placeholder:font-light placeholder:text-muted hover:border-[#9a9a9a] focus-visible:border-navy focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--figma-navy)_14%,transparent)] disabled:cursor-not-allowed disabled:bg-page disabled:text-muted aria-invalid:border-brand-red-text aria-invalid:focus-visible:shadow-[0_0_0_3px_var(--figma-red-10)] motion-reduce:transition-none";

/** Single-line controls share one height so inputs and selects line up in a grid row. */
export const controlHeight = "h-14";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
