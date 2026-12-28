import { countWords, RevealWords } from "@/website/components/common/motion/RevealWords";
import Heading from "@/website/components/common/typography/Heading";

interface LeadHeadingProps {
  id: string;
  /** Red first line. */
  accent: string;
  title: string;
  className?: string;
}

/** Left-aligned two-line section heading: a red accent line over the title. Place it inside a RevealGroup. */
export default function LeadHeading({ id, accent, title, className }: LeadHeadingProps) {
  return (
    <Heading id={id} reveal="heading" className={["wrap-anywhere", className].filter(Boolean).join(" ")}>
      <span className="block text-brand-red"><RevealWords>{accent}</RevealWords></span>{" "}
      <RevealWords start={countWords(accent)}>{title}</RevealWords>
    </Heading>
  );
}
