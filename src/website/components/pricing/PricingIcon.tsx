import type { ReactNode } from "react";
import type { PricingIconName } from "@/website/types/pricing";

/** Line icons on a 24px grid, drawn in currentColor so the parent sets the colour. */
const paths: Record<PricingIconName, ReactNode> = {
  check: <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />,
  arrow: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.4 2.6 3.6 5.6 3.6 9s-1.2 6.4-3.6 9c-2.4-2.6-3.6-5.6-3.6-9S9.6 5.6 12 3Z" />
    </>
  ),
  phone: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),
  cart: (
    <>
      <path d="M2.5 3.5h2.4l2.4 11.2h10.4l2-8H6.1" />
      <circle cx="9" cy="19.5" r="1.4" />
      <circle cx="16.8" cy="19.5" r="1.4" />
    </>
  ),
  chart: <path d="M3.5 3.5v17h17M7.5 15l3.5-4 3 2.5 5-6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.5-4.5" />
    </>
  ),
  moon: <path d="M20 13.4A8.5 8.5 0 1 1 10.6 4a6.6 6.6 0 0 0 9.4 9.4ZM17.5 2.5v5M15 5h5" />,
  receipt: (
    <path d="M5 2.5h14v19l-2.3-1.5-2.4 1.5-2.3-1.5-2.3 1.5-2.4-1.5L5 21.5v-19ZM9 7h6M9 10h6M10.5 7c3 0 3 3 0 3H9.5l4.5 5" />
  ),
};

export function PricingIcon({ name, className }: { name: PricingIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
