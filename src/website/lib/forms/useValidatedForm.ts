"use client";

import { useState } from "react";

type Errors<F extends string> = Partial<Record<F, string>>;

interface ValidatedFormOptions<V extends Record<F, unknown>, F extends string> {
  initial: V;
  /** Fields in display order; the first one with an error gets focus. */
  fields: readonly F[];
  validateField: (field: F, values: V) => string | undefined;
  /** The DOM id of each field's control, for focusing. */
  fieldId: (field: F) => string;
}

/**
 * Field values plus the validation rhythm used across the site's forms: a field is checked when you leave it,
 * then live as you type once it has been visited (or the form submitted), so errors clear as you fix them.
 * On submit every field is checked and the first problem is scrolled to and focused.
 */
export function useValidatedForm<V extends Record<F, unknown>, F extends string>({ initial, fields, validateField, fieldId }: ValidatedFormOptions<V, F>) {
  const [values, setValues] = useState<V>(initial);
  const [errors, setErrors] = useState<Errors<F>>({});
  const [touched, setTouched] = useState<ReadonlySet<F>>(new Set());
  const [submitted, setSubmitted] = useState(false);

  function setValue<K extends F>(field: K, value: V[K]) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitted || touched.has(field)) setErrors((current) => ({ ...current, [field]: validateField(field, next) }));
  }

  function visit(field: F) {
    setTouched((current) => new Set(current).add(field));
    setErrors((current) => ({ ...current, [field]: validateField(field, values) }));
  }

  function focusFirst(found: Errors<F>) {
    const field = fields.find((name) => found[name]);
    if (!field) return;
    const control = document.getElementById(fieldId(field));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    control?.closest("[data-field]")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    control?.focus({ preventScroll: true });
  }

  /** Checks everything; returns the number of problems and focuses the first. */
  function validateAll() {
    setSubmitted(true);
    const found: Errors<F> = {};
    for (const field of fields) {
      const message = validateField(field, values);
      if (message) found[field] = message;
    }
    setErrors(found);
    focusFirst(found);
    return Object.keys(found).length;
  }

  /** Shows errors that came back from the server. */
  function applyErrors(found: Errors<F>) {
    setSubmitted(true);
    setErrors(found);
    focusFirst(found);
  }

  function reset() {
    setValues(initial);
    setErrors({});
    setTouched(new Set());
    setSubmitted(false);
  }

  /** The error to show for a field: only once it has been visited or the form submitted. */
  const errorFor = (field: F) => (submitted || touched.has(field) ? errors[field] : undefined);

  return { values, setValue, visit, errorFor, validateAll, applyErrors, reset };
}
