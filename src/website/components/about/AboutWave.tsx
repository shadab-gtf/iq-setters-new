import { SiteImage } from "@/website/components/common/SiteImage";

/**
 * The tilted pink wave behind the Mission and Team sections.
 * Pass the position, width and opacity through `className`; the parent must be `relative`.
 */
export default function AboutWave({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 aspect-[1739.33/555.5] origin-top-left -rotate-[6.44deg] ${className}`}
    >
      <SiteImage
        src="/design/about/about-wave.webp"
        alt=""
        width={1800}
        height={1012}
        sizes="121vw"
        className="size-full object-cover object-[50%_38%]"
      />
      {/* Fades the wave out at its top and bottom edges. */}
      <div className="absolute inset-0 bg-[linear-gradient(var(--figma-page),transparent_49%,var(--figma-page))]" />
    </div>
  );
}
