import type { ComponentPropsWithoutRef } from "react";

const displayHeading =
  "text-[clamp(30px,4vw,48px)] font-medium leading-[1.3] tracking-[-.021em] text-balance text-[var(--figma-black)] [text-box:trim-both_cap_alphabetic]";

interface HeadingProps extends ComponentPropsWithoutRef<"h2"> {
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "display" | "inherit";
}

export function Heading({ as: Tag = "h2", size = "display", className, ...props }: HeadingProps) {
  return <Tag {...props} className={[size === "display" && displayHeading, className].filter(Boolean).join(" ")} />;
}

export function Paragraph({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return <p {...props} className={["text-[14px] leading-[22px] font-light text-ink", className].filter(Boolean).join(" ")} />;
}

interface EyebrowProps extends ComponentPropsWithoutRef<"p"> {
  weight?: "regular" | "medium";
}

export function Eyebrow({ weight = "medium", className, ...props }: EyebrowProps) {
  return (
    <p
      {...props}
      className={[
        "text-[10px] leading-[14px] tracking-[.5px] uppercase",
        weight === "regular" ? "font-normal" : "font-medium",
        className,
      ].filter(Boolean).join(" ")}
    />
  );
}
