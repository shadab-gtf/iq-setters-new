import type { CSSProperties } from "react";

/**
 * Splits text into word spans for the reveal. Each word carries its position as `--word`, which the CSS load
 * intro uses for its stagger; `start` continues the count when a heading is built from several pieces.
 */
export function RevealWords({ children, start = 0 }: { children: string; start?: number }) {
  let word = start;
  return children.split(/(\s+)/u).map((part, index) => (
    !part || /^\s+$/u.test(part) ? part : (
      <span key={index} className="inline-block max-w-full" data-text-reveal-word style={{ "--word": word++ } as CSSProperties}>{part}</span>
    )
  ));
}

/** Number of words RevealWords will produce, for chaining `start`. */
export function countWords(text: string) {
  return text.split(/\s+/u).filter(Boolean).length;
}
