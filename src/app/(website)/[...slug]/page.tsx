import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoonView } from "@/website/components/common/ComingSoonView";
import { comingSoonMetadata } from "@/website/services/comingSoonMetadata";
import { comingSoonContent } from "@/website/services/data/comingSoonData";
import { getWebsiteData } from "@/website/services/websiteService";

type Params = { slug: string[] };

/** Only the planned pages render here; any other address is a 404. */
export const dynamicParams = false;

const pathOf = (slug: readonly string[]) => `/${slug.join("/")}`;
const findPage = (slug: readonly string[]) => comingSoonContent.pages.find((page) => page.href === pathOf(slug));

export function generateStaticParams(): Params[] {
  return comingSoonContent.pages.map((page) => ({ slug: page.href.slice(1).split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const page = findPage((await params).slug);
  return page ? comingSoonMetadata(page) : {};
}

export default async function ComingSoonPage({ params }: { params: Promise<Params> }) {
  const page = findPage((await params).slug);
  if (!page) notFound();

  const { comingSoon } = await getWebsiteData();
  return <ComingSoonView content={comingSoon} page={page} />;
}
