"use client";

import { ErrorPanel } from "@/components/ui/error-panel";
import { designStyles } from "@/lib/design/style-colors";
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
