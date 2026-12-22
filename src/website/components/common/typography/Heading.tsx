import type { ComponentPropsWithoutRef } from "react";
import type { TextRevealKind } from "@/website/types/motion";

const displayHeading =
  "text-[clamp(30px,4vw,48px)] font-medium leading-[1.3] tracking-[-.021em] text-balance text-[var(--figma-black)] [text-box:trim-both_cap_alphabetic]";

interface HeadingProps extends ComponentPropsWithoutRef<"h2"> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: "display" | "inherit";
  reveal?: TextRevealKind;
}

export default function Heading({ as: Tag = "h2", size = "display", reveal, className, ...props }: HeadingProps) {
  return <Tag data-text-reveal={reveal} {...props} className={[size === "display" && displayHeading, className].filter(Boolean).join(" ")} />;
}
