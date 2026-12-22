"use client";

import { ErrorPanel } from "@/website/components/common/ErrorPanel";

export default function Error({ retry }: { retry: () => void }) {
  return <ErrorPanel retry={retry} />;
}
