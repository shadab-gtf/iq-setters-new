import { LegalIcon } from "@/website/components/legal/LegalIcon";
import type { LegalBlock } from "@/website/types/legal";

const copy = "text-[clamp(16px,1.35vw,20px)]/[1.85] font-light tracking-[0.02em] text-muted";
const gap = "mt-[clamp(14px,1.4vw,20px)]";
const letter = (index: number) => String.fromCharCode(97 + index);
const isExternal = (href: string) => /^https?:\/\//.test(href);

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className={`${copy} ${gap}`}>{block.text}</p>;

    case "list":
      return (
        <ul role="list" className={`${gap} space-y-[clamp(8px,0.9vw,12px)]`}>
          {block.items.map((item) => (
            <li
              key={item}
              className={`${copy} relative pl-8 before:absolute before:top-[0.8em] before:left-1 before:size-1.5 before:-translate-y-1/2 before:rounded-full before:bg-brand-red before:content-['']`}
            >
              {item}
            </li>
          ))}
        </ul>
      );

    case "callout":
      return (
        <p className={`${gap} flex gap-4 rounded-[var(--figma-radius-20)] bg-blush p-[clamp(18px,1.8vw,26px)] text-[clamp(15px,1.25vw,18px)]/[1.6] tracking-[0.01em] text-ink`}>
          <LegalIcon name="shield" className="mt-0.5 size-6 shrink-0 text-brand-red" />
          <span>{block.text}</span>
        </p>
      );

    case "subsections":
      return (
        <ol role="list" className={`${gap} space-y-[clamp(18px,1.8vw,26px)]`}>
          {block.items.map((item, index) => (
            <li key={item.title} className="grid grid-cols-[28px_minmax(0,1fr)]">
              <span aria-hidden="true" className="pt-0.5 text-[14px]/6 text-brand-red-text">
                {letter(index)}.
              </span>
              <div>
                <h3 className="text-[clamp(17px,1.35vw,19px)]/[1.45] font-normal tracking-[0.01em] text-ink">{item.title}</h3>
                <p className={`${copy} mt-1.5`}>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "groups":
      return (
        <ul role="list" className={`${gap} grid gap-3 sm:grid-cols-2 xl:grid-cols-3`}>
          {block.items.map((group) => (
            <li key={group.title} className="rounded-[var(--figma-radius-20)] bg-page p-[clamp(18px,1.7vw,24px)]">
              <h3 className="text-[16px]/6 font-normal text-ink">{group.title}</h3>
              <ol role="list" className="mt-3 space-y-1.5">
                {group.items.map((item, index) => (
                  <li key={item} className="flex gap-3 text-[15px]/6 font-light text-muted">
                    <span aria-hidden="true" className="w-5 shrink-0 text-[13px] tabular-nums text-brand-red-text">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      );

    case "details":
      return (
        <dl className={`${gap} grid gap-px overflow-clip rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) bg-(--figma-stat-border) sm:grid-cols-2`}>
          {block.items.map((item) => (
            <div key={item.label} className="bg-white p-[clamp(16px,1.6vw,22px)]">
              <dt className="text-[12px]/4 tracking-[0.5px] text-muted uppercase">{item.label}</dt>
              <dd className="mt-2 text-[16px]/6 text-ink wrap-anywhere">
                {item.href ? (
                  <a
                    href={item.href}
                    {...(isExternal(item.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="rounded-sm underline-offset-4 hover:text-brand-red-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      );
  }
}

/** Renders a legal section's content blocks in order. The first block sits snug under the heading. */
export function LegalBlocks({ blocks }: { blocks: readonly LegalBlock[] }) {
  return (
    <div className="[&>*:first-child]:mt-[clamp(12px,1.3vw,18px)]">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}
