import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { RootDocument } from "@/website/components/common/RootDocument";
import { colors } from "@/website/constants/tokens";
import { siteMetadata } from "@/website/services/siteMetadata";

import "./globals.css";

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = { themeColor: colors.page };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootDocument>{children}</RootDocument>;
}
