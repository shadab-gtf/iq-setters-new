import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { colors, designStyles } from "@/lib/design/style-colors";

import "./globals.css";

const geist = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const title = "IQ Setters | Real Estate Lead Management Software";
const description =
  "Track, nurture, and convert your real estate leads with the iQLMS lead management platform from IQ Setters.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "IQ Setters",
  icons: { icon: "/design/3be455c0620249ab.png" },
  openGraph: {
    title,
    description,
    siteName: "IQ Setters",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = { themeColor: colors.page };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} motion-safe:scroll-smooth [@media(scripting:enabled)_and_(forced-colors:none)]:has-[[data-page-scrollbar]]:[scrollbar-width:none] [@media(scripting:enabled)_and_(forced-colors:none)]:has-[[data-page-scrollbar]]:[&::-webkit-scrollbar]:hidden`} style={designStyles}>
      <body className="bg-page font-sans text-ink [font-synthesis:none] [&_:is(a,button,summary):focus-visible]:outline-2 [&_:is(a,button,summary):focus-visible]:outline-offset-4 [&_:is(a,button,summary):focus-visible]:outline-brand-action [&_:is(section,footer)[id]]:scroll-mt-4">
        {children}
      </body>
    </html>
  );
}
