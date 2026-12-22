import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: "article" | "div" | "li";
}

export function Card({ as: Tag = "div", className, ...props }: CardProps) {
  return (
    <Tag
      {...props}
      className={["rounded-[var(--card-radius,var(--figma-radius-12))]", className].filter(Boolean).join(" ")}
    />
  );
}
