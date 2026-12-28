import type { ReactNode } from "react";
import Para from "@/website/components/common/typography/Para";

export interface FaqAccordionItem {
  question: ReactNode;
  answer: ReactNode;
  /** Stable key; defaults to the question when that is a string. */
  id?: string;
}

interface FaqAccordionProps {
  items: readonly FaqAccordionItem[];
  /** Shared `name` of the <details>, so opening one question closes the others in the group. */
  group: string;
  /** Index of the question open on first render; `null` keeps all closed. */
  defaultOpen?: number | null;
  className?: string;
}

/**
 * The FAQ question list: native <details> (works without JavaScript, searchable with find-in-page), opening
 * with a height and fade transition. No server-only parts, so client components can render it too.
 */
export function FaqAccordion({ items, group, defaultOpen = 0, className }: FaqAccordionProps) {
  return (
    <div className={["grid gap-[clamp(14px,1.4vw,20px)]", className].filter(Boolean).join(" ")}>
      {items.map(({ question, answer, id }, index) => (
        <details
          key={id ?? (typeof question === "string" ? question : index)}
          name={group}
          open={index === defaultOpen}
          className="group rounded-(--figma-radius-16) border border-(--figma-gray-border) bg-(--figma-white-90) transition-colors duration-200 hover:border-[color-mix(in_srgb,var(--figma-red)_30%,transparent)] open:border-(--figma-red-20) open:bg-(--figma-white) open:shadow-[0_2px_10px_var(--figma-shadow-10)] motion-safe:disclosure-motion motion-reduce:transition-none"
        >
          <summary className="flex min-h-[clamp(64px,6vw,84px)] cursor-pointer list-none items-center justify-between gap-[18px] rounded-[inherit] px-[clamp(18px,2.25vw,32px)] py-3.5 text-[clamp(16px,1.3vw,18px)]/[1.375] tracking-[0.022em] text-(color:--figma-black) [font-weight:var(--figma-weight-regular)] [&::-webkit-details-marker]:hidden">
            {question}
            <span className="grid flex-[0_0_15px] place-items-center" aria-hidden="true">
              <svg
                viewBox="0 0 15 8"
                width={15}
                height={8}
                className="block fill-black group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-[280ms] motion-safe:ease-disclosure"
              >
                <path d="M7.5 8a.69.69 0 0 1-.48-.2L.2 1.14a.66.66 0 0 1 0-.94.69.69 0 0 1 .96 0L7.5 6.39 13.84.2a.69.69 0 0 1 .96 0 .66.66 0 0 1 0 .94L7.98 7.8A.69.69 0 0 1 7.5 8Z" />
              </svg>
            </span>
          </summary>
          <div className="min-h-0 overflow-clip">
            <div className="mx-[clamp(18px,2.25vw,32px)] border-t border-transparent pt-[clamp(18px,2.04vw,29px)] pb-[clamp(20px,2.24vw,32px)] [border-image:url('/design/e0df8077fbb553ab.svg')_1_stretch]">
              <Para>{answer}</Para>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
