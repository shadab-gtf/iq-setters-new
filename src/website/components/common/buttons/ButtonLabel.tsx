"use client";

import { useButtonLabel } from "@/website/hooks/useButtonLabel";

export function ButtonLabel({ children }: { children: string }) {
  const labelRef = useButtonLabel(children);

  return <span ref={labelRef} className="relative min-w-0"><span className="block">{children}</span></span>;
}
