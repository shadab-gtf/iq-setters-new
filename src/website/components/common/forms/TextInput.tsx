"use client";

import type { ComponentPropsWithRef } from "react";
import { useFieldControl } from "@/website/components/common/forms/Field";
import { controlBase, controlHeight, cx } from "@/website/components/common/forms/controlStyles";

export type TextInputProps = ComponentPropsWithRef<"input">;

/** A single-line input. Inside a Field it picks up the label, hint and error wiring. */
export function TextInput({ className, type = "text", ...props }: TextInputProps) {
  const control = useFieldControl(props);
  return <input {...control} type={type} className={cx(controlBase, controlHeight, className)} />;
}
