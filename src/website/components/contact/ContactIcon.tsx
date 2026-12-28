import type { ReactNode } from "react";
import type { ContactIconName } from "@/website/types/contact";

/** Line icons on a 24px grid, drawn in currentColor so the parent sets the colour. */
const paths: Record<ContactIconName, ReactNode> = {
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  headset: (
    <>
      <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
      <rect x="3.5" y="13" width="4" height="6" rx="1.5" />
      <rect x="16.5" y="13" width="4" height="6" rx="1.5" />
      <path d="M18.5 19c0 1.2-1.5 2-3.5 2h-2" />
    </>
  ),
  phone: (
    <path d="M8.2 3.5H5.6A1.6 1.6 0 0 0 4 5.2C4.4 13.4 10.6 19.6 18.8 20a1.6 1.6 0 0 0 1.7-1.6v-2.6a1 1 0 0 0-.8-1l-3.3-.8a1 1 0 0 0-1 .3l-1.5 1.6a12.4 12.4 0 0 1-5.8-5.8l1.6-1.5a1 1 0 0 0 .3-1l-.8-3.3a1 1 0 0 0-1-.8Z" />
  ),
  building: (
    <>
      <rect x="4.5" y="3.5" width="11" height="17" rx="1.5" />
      <path d="M15.5 9.5h3a1 1 0 0 1 1 1v10M8 7.5h1M11 7.5h1M8 11h1M11 11h1M8 14.5h1M11 14.5h1M9 20.5v-3h2v3M3 20.5h18" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  arrow: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  external: <path d="M7 17 17 7M8.5 7H17v8.5" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
};

export function ContactIcon({ name, className, strokeWidth = 1.75 }: { name: ContactIconName; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
