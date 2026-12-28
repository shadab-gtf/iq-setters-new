import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/website/components/common/forms/controlStyles";

interface FormGridProps extends ComponentPropsWithoutRef<"div"> {
  /** `2` puts `half` Fields side by side from the small breakpoint up; phones always stack. */
  columns?: 1 | 2;
}

/** Lays out Fields. Each Field picks its width with `span`. */
export function FormGrid({ columns = 2, className, ...props }: FormGridProps) {
  return <div {...props} className={cx("grid gap-x-4 gap-y-6", columns === 2 && "sm:grid-cols-2", className)} />;
}
