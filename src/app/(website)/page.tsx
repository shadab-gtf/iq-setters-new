import HomePageContent from "@/website/components/home/HomePageContent";
import { getWebsiteData } from "@/website/services/websiteService";

export default async function HomePage() {
  const { home } = await getWebsiteData();
  return <HomePageContent data={home} />;
}
