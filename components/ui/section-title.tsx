import type { ReactNode } from "react";
import { RevealWords } from "@/components/ui/reveal-words";
import { Heading, Paragraph } from "@/components/ui/typography";

interface SectionTitleProps {
  id: string;
  accent: string;
  title: string;
  description?: ReactNode;
  accentPosition?: "first" | "last";
  inline?: boolean;
  className?: string;
}

export function SectionTitle({
  id,
  accent,
  title,
  description,
  accentPosition = "first",
  inline = false,
  className,
}: SectionTitleProps) {
  const accentText = <span className={inline ? "text-brand-red" : "block text-brand-red"}><RevealWords>{accent}</RevealWords></span>;
  const mainText = <RevealWords>{title}</RevealWords>;

  return (
    <div className={["mx-auto max-w-[854px] text-center", className].filter(Boolean).join(" ")} data-text-reveal-group>
      <Heading id={id} className="wrap-anywhere" data-text-reveal="heading">
        {accentPosition === "first" ? <>{accentText}{" "}{mainText}</> : <>{mainText}{" "}{accentText}</>}
      </Heading>
      {description && <Paragraph className="mt-6 md:mt-[var(--section-copy-gap,48px)]" data-text-reveal="copy">{description}</Paragraph>}
    </div>
  );
}
