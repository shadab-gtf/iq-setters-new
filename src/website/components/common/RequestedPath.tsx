"use client";

import { usePathname } from "next/navigation";

/** The address the visitor asked for, so they can spot a typo. Renders nothing until the path is known. */
export function RequestedPath({ lead }: { lead: string }) {
  const pathname = usePathname();
  if (!pathname || pathname === "/") return null;
  let shown = pathname;
  try {
    shown = decodeURI(pathname);
  } catch {
    // A malformed escape sequence: show the address exactly as typed.
  }

  return (
    <p className="text-[15px]/6 font-light text-muted">
      {lead}{" "}
      <span className="rounded-md border border-(--figma-stat-border) bg-white/70 px-2 py-0.5 font-normal text-ink [overflow-wrap:anywhere]">{shown}</span>
    </p>
  );
}
