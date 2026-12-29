import type { PartnerArt as PartnerArtData } from "@/website/types/products";

const sheet = "rounded-[var(--figma-radius-12)] border border-(--figma-gray-border) bg-white shadow-[0_6px_24px_color-mix(in_srgb,var(--figma-navy)_7%,transparent)]";
const navyChip = "rounded-[var(--figma-radius-6)] bg-[#12123A] px-3 py-1.5 text-xs/4 font-medium whitespace-nowrap text-white";

function Cursor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path d="M2 1.5l11.5 5.2-5 1.4-2 5.2L2 1.5Z" fill="currentColor" />
    </svg>
  );
}

const barHeights = ["h-[22%]", "h-[34%]", "h-[30%]", "h-[52%]", "h-[78%]"];
const barColors = ["bg-[#F6CFCF]", "bg-[#F6CFCF]", "bg-[#F4C3C3]", "bg-[#EF8F8F]", "bg-[#E52222]"];
const avatarColors = ["bg-[#E52222] text-white", "bg-[#F7B23B] text-ink", "bg-[#94A8F5] text-ink", "bg-[#8FD3B6] text-ink", "bg-[#12123A] text-white"];
const moduleColors = ["bg-[#F8E1E1]", "bg-[#E1E7F8]", "bg-[#DDF1E7]"];

/** Sample-UI illustrations for the partner cards. Decorative: the card's heading and text carry the meaning. */
export function PartnerArt({ art }: { art: PartnerArtData }) {
  switch (art.kind) {
    case "growth":
      return (
        <div className="relative flex h-full items-start gap-[4%] pt-5 pl-5">
          <div className={`${sheet} relative h-[82%] w-[52%] p-4`}>
            <p className="text-xs/4 text-[#44445A]">{art.flowLabel}</p>
            <div className="mt-6 grid gap-10">
              <span className="block h-px bg-(--figma-gray-border)" />
              <span className="block h-px bg-(--figma-gray-border)" />
              <span className="block h-px bg-(--figma-gray-border)" />
            </div>
            <span className={`${navyChip} absolute top-[34px] left-1/2 -translate-x-1/2`}>{art.chip}</span>
          </div>
          <div className="relative mt-4 w-[38%]">
            <div className={`${sheet} flex h-[120px] items-end justify-center gap-[6%] px-4 pb-4`}>
              {barHeights.map((height, index) => (
                <span key={height} data-rise-item className={`block w-[14%] rounded-[3px] ${height} ${barColors[index]}`} />
              ))}
            </div>
            <Cursor className="absolute top-[118px] left-[28%] size-4 text-[#12123A]" />
            <span className={`${navyChip} absolute top-[140px] left-[32%]`}>{art.cursor}</span>
          </div>
        </div>
      );
    case "workflow":
      return (
        <div className="relative h-full overflow-hidden">
          <pre className="absolute top-2 left-6 font-mono text-[13px]/[26px] text-[#9A9AAB]">{art.code.join("\n")}</pre>
          <div className={`${sheet} absolute top-[46px] right-[6%] w-[42%] p-4`}>
            <span className="block h-14 rounded-[var(--figma-radius-8)] bg-[#F8DCDC]" />
            <span className="mt-4 block h-1.5 rounded-full bg-[#E8E9EF]" />
            <span className="mt-2 block h-1.5 w-2/3 rounded-full bg-[#E8E9EF]" />
          </div>
          <span className={`${navyChip} absolute top-[154px] right-[22%] flex items-center gap-1.5 ring-4 ring-[color-mix(in_srgb,var(--figma-navy)_10%,transparent)]`}>
            <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true"><path d="M2.5 6.5l2.2 2.2 4.8-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {art.chip}
          </span>
        </div>
      );
    case "team":
      return (
        <div className="relative flex h-full flex-col px-6 pt-6">
          <p className={`${sheet} self-start px-5 py-3 text-sm/5 text-ink`}>{art.message}</p>
          <p data-rise-item className="mt-4 self-end rounded-[var(--figma-radius-8)] bg-[#12123A] px-5 py-3 text-sm/5 text-white">{art.reply}</p>
          <div className="mt-auto mb-6 flex">
            {[...art.avatars, "+"].map((name, index) => (
              <span key={name} data-rise-item className={`-ml-2 grid size-12 place-items-center rounded-full text-xs font-medium ring-2 ring-white first:ml-0 ${avatarColors[index]}`}>
                {name}
              </span>
            ))}
          </div>
        </div>
      );
    case "modules":
      return (
        <div className="relative flex h-full justify-center overflow-hidden px-6 pt-5">
          <span className="absolute top-[64px] bottom-0 left-[12%] w-[76%] rounded-t-[var(--figma-radius-12)] bg-white/70" />
          <div className={`${sheet} relative h-[calc(100%+12px)] w-[min(100%,346px)] rounded-b-none p-4`}>
            <div className="flex gap-1.5">
              <span className="size-2 rounded-full bg-[#FF5F57]" />
              <span className="size-2 rounded-full bg-[#FEBC2E]" />
              <span className="size-2 rounded-full bg-[#28C840]" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {art.modules.map((name, index) => (
                <span key={name} data-rise-item className={`grid h-[100px] place-items-center rounded-[var(--figma-radius-8)] text-[13px] font-medium text-ink ${moduleColors[index]}`}>
                  {name}
                </span>
              ))}
            </div>
          </div>
          <Cursor className="absolute top-[118px] left-[calc(50%+92px)] size-4 text-[#E52222] max-sm:left-[72%]" />
          <span className="absolute top-[136px] left-[calc(50%+100px)] rounded-[var(--figma-radius-6)] bg-[#E52222] px-3 py-1.5 text-xs/4 font-medium whitespace-nowrap text-white max-sm:left-auto max-sm:right-3">{art.cursor}</span>
        </div>
      );
  }
}
