"use client";

import type { ComponentPropsWithRef } from "react";
import { useFieldControl } from "@/website/components/common/forms/Field";
import { controlBase, cx } from "@/website/components/common/forms/controlStyles";

export type TextAreaProps = ComponentPropsWithRef<"textarea">;

/** A multi-line input that the reader can stretch vertically. */
export function TextArea({ className, rows = 4, ...props }: TextAreaProps) {
  const control = useFieldControl(props);
  return <textarea {...control} rows={rows} className={cx(controlBase, "min-h-28 resize-y py-4 leading-6", className)} />;
}
