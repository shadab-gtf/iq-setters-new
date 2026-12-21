import type { ComponentPropsWithoutRef } from "react";
import { buttonBase, buttonVariants } from "@/components/ui/button-styles";
import { SiteImage } from "@/components/ui/site-image";

interface ButtonLinkProps extends ComponentPropsWithoutRef<"a"> {
  href: string;
  variant?: keyof typeof buttonVariants;
}

export function ButtonLink({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...props}
      className={[buttonBase, buttonVariants[variant], className].filter(Boolean).join(" ")}
    >
      {children}
      <SiteImage
        src={variant === "secondary" ? "/design/97c3f94d5bb667c0.svg" : "/design/033aaf9c2fd26b98.svg"}
        width={12}
        height={8}
        alt=""
        unoptimized
        className="shrink-0 transition-transform duration-200 group-hover/button:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
      />
    </a>
  );
}
