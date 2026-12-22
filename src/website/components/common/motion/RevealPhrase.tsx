import type { CSSProperties, ReactNode } from "react";

interface RevealPhraseProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealPhrase({ children, delay = 0, className = "inline-block" }: RevealPhraseProps) {
  const style: CSSProperties & { "--hero-phrase-delay": string } = { "--hero-phrase-delay": `${delay}ms` };

  return (
    <span className={`${className} [clip-path:inset(-0.12em)]`}>
      <span className="inline-block motion-safe:animate-hero-phrase" style={style}>{children}</span>
    </span>
  );
}
