import type { ComponentPropsWithoutRef } from "react";
import { ButtonLabel } from "@/website/components/common/buttons/ButtonLabel";
import { buttonClassName, type ButtonVariant } from "@/website/components/common/buttons/buttonStyles";
import { SiteImage } from "@/website/components/common/SiteImage";

interface ButtonLinkProps extends ComponentPropsWithoutRef<"a"> {
  href: string;
  variant?: ButtonVariant;
  animateLabel?: boolean;
}

export function ButtonLink({
  variant = "primary",
  animateLabel = true,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...props}
      className={buttonClassName(variant, className)}
    >
      {animateLabel && typeof children === "string" ? <ButtonLabel>{children}</ButtonLabel> : children}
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
