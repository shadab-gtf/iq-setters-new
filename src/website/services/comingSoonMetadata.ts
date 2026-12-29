import type { Metadata } from "next";
import type { ComingSoonPage } from "@/website/types/comingSoon";

/** A placeholder page: titled for what it will be, kept out of search results until the real page ships. */
export function comingSoonMetadata(page: ComingSoonPage): Metadata {
  return {
    title: `${page.name}: coming soon | IQ Setters`,
    description: page.summary,
    robots: { index: false, follow: true },
  };
}
