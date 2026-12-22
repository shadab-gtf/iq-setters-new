import type { FooterData } from "@/website/types/footer";
import type { HeaderProps } from "@/website/types/header";
import type { HomePageData } from "@/website/types/home";

export interface WebsiteData {
  header: HeaderProps;
  footer: FooterData;
  home: HomePageData;
}
