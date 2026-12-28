import CtaBanner from "@/website/components/common/CtaBanner";
import type { CareersContent } from "@/website/types/culture";

export default function CareersSection({ content }: { content: CareersContent }) {
  return <CtaBanner id="careers" content={content} />;
}
