import type { AboutPageData } from "@/website/types/about";
import type { BlogData } from "@/website/types/blog";
import type { ContactPageData } from "@/website/types/contact";
import type { CareersPageData } from "@/website/types/careers";
import type { FaqPageData } from "@/website/types/faqPage";
import type { CulturePageData } from "@/website/types/culture";
import type { FooterData } from "@/website/types/footer";
import type { HeaderProps } from "@/website/types/header";
import type { HomePageData } from "@/website/types/home";
import type { PricingPageData } from "@/website/types/pricing";

export interface WebsiteData {
  header: HeaderProps;
  footer: FooterData;
  home: HomePageData;
  about: AboutPageData;
  pricing: PricingPageData;
  culture: CulturePageData;
  careers: CareersPageData;
  faqs: FaqPageData;
  blog: BlogData;
  contact: ContactPageData;
}
