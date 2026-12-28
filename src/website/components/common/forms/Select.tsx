"use client";

import { useState, type ChangeEvent, type ComponentPropsWithRef } from "react";
import { useFieldControl } from "@/website/components/common/forms/Field";
import { controlBase, controlHeight, cx } from "@/website/components/common/forms/controlStyles";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<ComponentPropsWithRef<"select">, "children"> {
  options: readonly SelectOption[];
  /** Greyed first option with an empty value, e.g. "Choose years". Pair it with `required` to force a choice. */
  placeholder?: string;
}

/**
 * A native select, styled to match the inputs: native keeps the platform picker on phones, keyboard
 * type-ahead and screen-reader support for free.
 */
export function Select({ options, placeholder, className, onChange, ...props }: SelectProps) {
  const control = useFieldControl(props);
  const controlled = control.value !== undefined;
  // With a placeholder and no value, start on the placeholder (a disabled first option is otherwise skipped).
  const [own, setOwn] = useState(String(control.defaultValue ?? (placeholder !== undefined ? "" : (options[0]?.value ?? ""))));
  const current = controlled ? String(control.value) : own;
  const empty = placeholder !== undefined && current === "";

  function change(event: ChangeEvent<HTMLSelectElement>) {
    if (!controlled) setOwn(event.target.value);
    onChange?.(event);
  }

  return (
    <div className="relative">
      <select
        {...control}
        defaultValue={controlled ? undefined : own}
        onChange={change}
        data-empty={empty || undefined}
        className={cx(controlBase, controlHeight, "cursor-pointer appearance-none pr-12 data-[empty]:font-light data-[empty]:text-muted", className)}
      >
        {placeholder !== undefined && (
          <option value="" disabled={control.required}>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled} className="text-ink">
            {option.label}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[18px] size-4 -translate-y-1/2 fill-none stroke-ink stroke-[1.5]"
      >
        <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
