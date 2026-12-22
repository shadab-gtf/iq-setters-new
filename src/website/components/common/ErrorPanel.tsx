import { Button } from "@/website/components/common/buttons/Button";
import Heading from "@/website/components/common/typography/Heading";
import Para from "@/website/components/common/typography/Para";

interface ErrorPanelProps {
  retry: () => void;
}

export function ErrorPanel({ retry }: ErrorPanelProps) {
  return (
    <main className="mx-auto grid min-h-[70svh] max-w-[52rem] content-center justify-items-start gap-6 p-[clamp(1rem,5vw,4rem)] font-[family-name:system-ui,sans-serif] text-ink">
      <div role="alert">
        <Heading as="h1" size="inherit" className="mb-2 text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] font-medium">
          This page is temporarily unavailable.
        </Heading>
        <Para variant="inherit" className="text-muted">Try loading the page again.</Para>
      </div>
      <Button
        className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        onClick={retry}
      >
        Try again
      </Button>
    </main>
  );
}
