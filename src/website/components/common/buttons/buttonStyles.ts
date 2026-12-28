const buttonBase = "group/button inline-flex min-h-11 min-w-0 max-w-full cursor-pointer items-center justify-center gap-3 rounded-pill border px-6 py-2.5 text-center text-sm font-normal tracking-[.5px] wrap-anywhere uppercase shadow-[0_2px_20px_5px_color-mix(in_srgb,var(--figma-white)_5%,transparent)] backdrop-blur-[40px] transition-colors duration-200 motion-reduce:transition-none";

const buttonVariants = {
  primary: "border-brand-action bg-brand-action text-white hover:border-brand-action-hover hover:bg-brand-action-hover",
  secondary: "border-brand-action bg-white text-black",
  /** Quiet white button with a light red edge that firms up on hover. */
  outline: "border-(--figma-red-20) bg-white text-black hover:border-brand-action",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export function buttonClassName(variant: ButtonVariant, className?: string) {
  return [buttonBase, buttonVariants[variant], className].filter(Boolean).join(" ");
}
