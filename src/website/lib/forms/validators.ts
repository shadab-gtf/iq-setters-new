/**
 * Small, dependency-free checks shared by the browser and the server. Each returns an error message, or
 * undefined when the value passes, so they chain with `??`.
 */
export type Check<T> = (value: T) => string | undefined;

export const required = (message: string): Check<string> => (value) => (value.trim() ? undefined : message);

export const minLength = (length: number, message: string): Check<string> => (value) =>
  value.trim().length >= length ? undefined : message;

export const maxLength = (length: number, message: string): Check<string> => (value) =>
  value.trim().length <= length ? undefined : message;

// Deliberately loose: one @, no spaces, a dot in the domain. The confirmation email is the real test.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const email = (message: string): Check<string> => (value) => (emailPattern.test(value.trim()) ? undefined : message);

/** Spaces, dashes, dots and brackets are fine; what is left must be an optional + and 8 to 15 digits. */
export const phone = (message: string): Check<string> => (value) =>
  /^\+?\d{8,15}$/.test(value.replace(/[\s().-]/g, "")) ? undefined : message;

export const oneOf = (allowed: readonly string[], message: string): Check<string> => (value) =>
  allowed.includes(value) ? undefined : message;

export interface FileRules {
  extensions: readonly string[];
  mimeTypes: readonly string[];
  maxBytes: number;
  messages: { required: string; type: string; size: string };
}

/** Checks extension and type (some systems send no type, so either one passing is enough) and size. */
export const file = (rules: FileRules): Check<File | null | undefined> => (value) => {
  if (!value || value.size === 0) return rules.messages.required;
  const name = value.name.toLowerCase();
  const typeOk = rules.extensions.some((extension) => name.endsWith(extension)) || rules.mimeTypes.includes(value.type);
  if (!typeOk) return rules.messages.type;
  if (value.size > rules.maxBytes) return rules.messages.size;
  return undefined;
};

/** Runs the checks in order and returns the first message. */
export function firstError<T>(value: T, ...checks: Check<T>[]) {
  for (const check of checks) {
    const message = check(value);
    if (message) return message;
  }
  return undefined;
}
