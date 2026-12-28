"use client";

import { createContext, useContext, useId, type ReactNode } from "react";
import { cx } from "@/website/components/common/forms/controlStyles";

interface FieldControlProps {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  required?: boolean;
}

const FieldContext = createContext<FieldControlProps | null>(null);

/**
 * The id, description and error wiring for the control inside a Field. Explicit props on the control win,
 * so a control still works on its own, outside a Field.
 */
export function useFieldControl<T extends { id?: string; "aria-describedby"?: string; required?: boolean }>(props: T) {
  const field = useContext(FieldContext);
  if (!field) return props;
  const describedBy = cx(field["aria-describedby"], props["aria-describedby"]) || undefined;
  return { ...field, ...props, id: props.id ?? field.id, "aria-describedby": describedBy, required: props.required ?? field.required };
}

export type FieldSpan = "full" | "half";

interface FieldProps {
  label: ReactNode;
  children: ReactNode;
  /** Shown under the control in red, and announced by screen readers. */
  error?: string;
  /** Helper text under the control, hidden while there is an error. */
  hint?: ReactNode;
  /** Marks the control required for assistive tech and the browser. Shows no asterisk unless `showRequired`. */
  required?: boolean;
  showRequired?: boolean;
  /** Text after the label, e.g. "(optional)". */
  labelSuffix?: ReactNode;
  /** Inside a two-column FormGrid: `half` takes one column, `full` (default) spans both. */
  span?: FieldSpan;
  id?: string;
  className?: string;
}

const spans: Record<FieldSpan, string> = { full: "sm:col-span-2", half: "sm:col-span-1" };

/** Label, control, hint and error for one form control. Put any control from common/forms inside it. */
export function Field({ label, children, error, hint, required, showRequired, labelSuffix, span = "full", id, className }: FieldProps) {
  const generated = useId();
  const controlId = id ?? `field${generated}`;
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;
  const describedBy = cx(error ? errorId : hint ? hintId : undefined) || undefined;

  return (
    <div data-field className={cx("min-w-0", spans[span], className)}>
      <label htmlFor={controlId} className="mb-2.5 block text-[13px]/5 font-normal text-ink">
        {label}
        {showRequired && required && <span aria-hidden="true" className="text-brand-red-text"> *</span>}
        {labelSuffix && <span className="font-normal"> {labelSuffix}</span>}
      </label>
      <FieldContext.Provider value={{ id: controlId, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined, required }}>
        {children}
      </FieldContext.Provider>
      {error ? (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-[13px]/5 font-normal text-brand-red-text">
          <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 size-4 shrink-0 fill-current">
            <path d="M8 1.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13Zm0 8.75a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8ZM8 4.4a.8.8 0 0 0-.8.84l.2 3.66a.6.6 0 0 0 1.2 0l.2-3.66A.8.8 0 0 0 8 4.4Z" />
          </svg>
          {error}
        </p>
      ) : (
        hint && <p id={hintId} className="mt-2 text-[13px]/5 font-light text-muted">{hint}</p>
      )}
    </div>
  );
}
