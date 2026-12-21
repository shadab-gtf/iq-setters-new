import { buttonBase, buttonVariants } from "@/components/ui/button-styles";

interface ErrorPanelProps {
  retry: () => void;
}

export function ErrorPanel({ retry }: ErrorPanelProps) {
  return (
    <main className="mx-auto grid min-h-[70svh] max-w-[52rem] content-center justify-items-start gap-6 p-[clamp(1rem,5vw,4rem)] font-[family-name:system-ui,sans-serif] text-ink">
      <div role="alert">
        <h1 className="mb-2 text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] font-medium">
          This page is temporarily unavailable.
        </h1>
        <p className="text-[var(--figma-muted)]">Try loading the page again.</p>
      </div>
      <button
        type="button"
        className={`${buttonBase} ${buttonVariants.primary} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink`}
        onClick={retry}
      >
        Try again
      </button>
    </main>
  );
}
