export type TextRevealKind = "heading" | "eyebrow" | "copy";

export interface ScrollActivity {
  readonly isScrolling: boolean;
  subscribe(listener: (scrolling: boolean) => void): () => void;
  dispose(): void;
}
