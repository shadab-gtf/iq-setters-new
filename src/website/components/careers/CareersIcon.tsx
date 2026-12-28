import type { ReactNode } from "react";
import type { CareersIconName } from "@/website/types/careers";

/** Line icons on a 24px grid, drawn in currentColor so the parent sets the colour. */
const paths: Record<CareersIconName, ReactNode> = {
  trophy: (
    <path d="M7.5 3.5h9v5.5a4.5 4.5 0 0 1-9 0V3.5ZM7.5 5.5H4.5v1.5A3.5 3.5 0 0 0 8 10.5M16.5 5.5h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 13.5v4M8 20.5h8M9.5 17.5h5v3h-5z" />
  ),
  growth: <path d="m3.5 16.5 5.5-5.5 4 4 7-7M15 8h5v5" />,
  rocket: (
    <>
      <path d="M14.5 4.2c2.4-1 4.6-1 5.6-.8.2 1 .2 3.2-.8 5.6-1 2.4-3.6 5-6.6 6.7l-3.8-3.8c1.7-3 4.3-5.6 5.6-7.7Z" />
      <path d="M8.9 11.9 6 11.5l2.6-3.1 3.5-.2M12.1 15.1l.4 2.9 3.1-2.6.2-3.5M7.6 16.4c-1.3-.3-2.6.5-3.1 2.1L4 20l1.5-.5c1.6-.5 2.4-1.8 2.1-3.1Z" />
      <circle cx="15.6" cy="8.4" r="1.4" />
    </>
  ),
  location: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3.5" y="7" width="17" height="12.5" rx="2" />
      <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M9 7v12.5M15 7v12.5" />
    </>
  ),
  arrow: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  phone: (
    <path d="M8.2 3.5H5.6A1.6 1.6 0 0 0 4 5.2C4.4 13.4 10.6 19.6 18.8 20a1.6 1.6 0 0 0 1.7-1.6v-2.6a1 1 0 0 0-.8-1l-3.3-.8a1 1 0 0 0-1 .3l-1.5 1.6a12.4 12.4 0 0 1-5.8-5.8l1.6-1.5a1 1 0 0 0 .3-1l-.8-3.3a1 1 0 0 0-1-.8Z" />
  ),
};

export function CareersIcon({ name, className, strokeWidth = 1.75 }: { name: CareersIconName; className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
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
