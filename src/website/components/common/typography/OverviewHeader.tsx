import type { ReactNode } from "react";
import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import { RevealWords } from "@/website/components/common/motion/RevealWords";
import Heading from "@/website/components/common/typography/Heading";
import Para from "@/website/components/common/typography/Para";

interface SectionTitleProps {
  id: string;
  accent: string;
  title: string;
  description?: ReactNode;
  accentPosition?: "first" | "last";
  inline?: boolean;
  variant?: "default" | "compact";
  className?: string;
}

export default function OverviewHeader({
  id,
  accent,
  title,
  description,
  accentPosition = "first",
  inline = false,
  variant = "default",
  className,
}: SectionTitleProps) {
  const accentText = <span className={inline ? "text-brand-red" : "block text-brand-red"}><RevealWords>{accent}</RevealWords></span>;
  const mainText = <RevealWords>{title}</RevealWords>;
  const compact = variant === "compact" && "max-w-[758px]! [&_h2]:text-ink! lg:[--section-copy-gap:40px]";

  return (
    <RevealGroup className={["mx-auto max-w-[854px] text-center", compact, className].filter(Boolean).join(" ")}>
      <Heading id={id} className="wrap-anywhere" reveal="heading">
        {accentPosition === "first" ? <>{accentText}{" "}{mainText}</> : <>{mainText}{" "}{accentText}</>}
      </Heading>
      {description && <Para className="mt-6 md:mt-[var(--section-copy-gap,48px)]" reveal="copy">{description}</Para>}
    </RevealGroup>
  );
}
