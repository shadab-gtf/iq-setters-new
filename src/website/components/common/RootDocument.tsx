import localFont from "next/font/local";
import type { ReactNode } from "react";
import { designStyles } from "@/website/constants/tokens";

const geist = localFont({
  src: "../../../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

/** The <html> and <body> shared by the root layout and the global 404 (which renders outside every layout). */
export function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} motion-safe:scroll-smooth [@media(scripting:enabled)_and_(forced-colors:none)]:has-[[data-page-scrollbar]]:[scrollbar-width:none] [@media(scripting:enabled)_and_(forced-colors:none)]:has-[[data-page-scrollbar]]:[&::-webkit-scrollbar]:hidden`} style={designStyles}>
      {/* Browser extensions (ColorZilla adds cz-shortcut-listen, for one) write attributes to <body> before React hydrates. */}
      <body suppressHydrationWarning className="bg-page font-sans text-ink [font-synthesis:none] [&_:is(a,button,summary):focus-visible]:outline-2 [&_:is(a,button,summary):focus-visible]:outline-offset-4 [&_:is(a,button,summary):focus-visible]:outline-brand-action [&_:is(section,footer)[id]]:scroll-mt-4">
        {children}
      </body>
    </html>
  );
}
