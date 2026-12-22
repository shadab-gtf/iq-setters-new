import type { ComponentPropsWithoutRef } from "react";
import { RevealWords } from "@/website/components/common/motion/RevealWords";
import type { TextRevealKind } from "@/website/types/motion";

interface RevealTextProps extends ComponentPropsWithoutRef<"span"> {
  children: string;
  kind: TextRevealKind;
}

export function RevealText({ children, kind, ...props }: RevealTextProps) {
  return <span {...props} data-text-reveal={kind}><RevealWords>{children}</RevealWords></span>;
}
