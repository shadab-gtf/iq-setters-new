import "server-only";

import type { Metadata } from "next";

const title = "IQ Setters | Real Estate Lead Management Software";
const description =
  "Track, nurture, and convert your real estate leads with the iQLMS lead management platform from IQ Setters.";

export const siteMetadata: Metadata = {
  title,
  description,
  applicationName: "IQ Setters",
  icons: { icon: { url: "/design/favicon-48.png", sizes: "48x48", type: "image/png" } },
  openGraph: {
    title,
    description,
    siteName: "IQ Setters",
    type: "website",
    locale: "en_IN",
  },
};
