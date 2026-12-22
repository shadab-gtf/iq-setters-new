import type { ComponentPropsWithoutRef } from "react";
import type { TextRevealKind } from "@/website/types/motion";

interface ParagraphProps extends ComponentPropsWithoutRef<"p"> {
  variant?: "body" | "inherit";
  reveal?: TextRevealKind;
}

export default function Para({ variant = "body", reveal, className, ...props }: ParagraphProps) {
  const body = variant === "body" && "text-[14px] leading-[22px] font-light text-ink";
  return <p data-text-reveal={reveal} {...props} className={[body, className].filter(Boolean).join(" ")} />;
}
