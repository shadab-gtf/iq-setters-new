"use client";

import { ErrorPanel } from "@/website/components/common/ErrorPanel";
import { designStyles } from "@/website/constants/tokens";
import "./globals.css";

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en" style={designStyles}>
      <body className="bg-page">
        <title>Page unavailable | IQ Setters</title>
        <ErrorPanel retry={retry} />
      </body>
    </html>
  );
}
