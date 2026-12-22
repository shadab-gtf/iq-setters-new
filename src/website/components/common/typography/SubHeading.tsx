import type { ComponentPropsWithoutRef } from "react";
import type { TextRevealKind } from "@/website/types/motion";

interface EyebrowProps extends ComponentPropsWithoutRef<"p"> {
  variant?: "label" | "inherit";
  weight?: "regular" | "medium";
  reveal?: TextRevealKind;
}

export default function SubHeading({ variant = "label", weight = "medium", reveal, className, ...props }: EyebrowProps) {
  const label = variant === "label" && "text-[10px] leading-[14px] tracking-[.5px] uppercase";
  const labelWeight = variant === "label" && (weight === "regular" ? "font-normal" : "font-medium");

  return (
    <p
      data-text-reveal={reveal}
      {...props}
      className={[label, labelWeight, className].filter(Boolean).join(" ")}
    />
  );
}
