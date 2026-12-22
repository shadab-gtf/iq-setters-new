const buttonBase = "group/button inline-flex min-h-11 min-w-0 max-w-full cursor-pointer items-center justify-center gap-3 rounded-pill border border-brand-action px-6 py-2.5 text-center text-sm font-normal tracking-[.5px] wrap-anywhere uppercase shadow-[0_2px_20px_5px_color-mix(in_srgb,var(--figma-white)_5%,transparent)] backdrop-blur-[40px] transition-colors duration-200 motion-reduce:transition-none";

const buttonVariants = {
  primary: "bg-brand-red text-white hover:bg-brand-action",
  secondary: "bg-white text-black",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export function buttonClassName(variant: ButtonVariant, className?: string) {
  return [buttonBase, buttonVariants[variant], className].filter(Boolean).join(" ");
}
