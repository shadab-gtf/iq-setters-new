import type { ComponentPropsWithoutRef } from "react";
import { buttonClassName, type ButtonVariant } from "@/website/components/common/buttons/buttonStyles";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
}

export function Button({ variant = "primary", type = "button", className, ...props }: ButtonProps) {
  return <button {...props} type={type} className={buttonClassName(variant, className)} />;
}
