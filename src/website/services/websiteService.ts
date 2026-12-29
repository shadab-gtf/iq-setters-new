import "server-only";

import { cache } from "react";
import type { WebsiteData } from "@/website/types/website";
import {
  aboutHeroContent,
  aboutTechnologyContent,
  clientsContent,
  missionContent,
  teamContent,
  valuesContent,
} from "./about/data/aboutData";
import {
  applicationContent,
  careersHeroContent,
  expectContent,
  rolesContent,
} from "./careers/data/careersData";
import {
  careersContent,
  cultureHeroContent,
  cultureIntroContent,
  cultureValuesContent,
  momentsContent,
} from "./culture/data/cultureData";
import { getBlogData } from "./blog/blogService";
import { contactChannelsContent, contactHeroContent, contactMessageContent, contactOfficesContent } from "./contact/data/contactData";
import { comingSoonContent } from "./data/comingSoonData";
import { headerContent, footerContent } from "./data/layoutData";
import { faqBrowserContent, faqContactContent, faqHeroContent } from "./faq/data/faqPageData";
import { notFoundContent } from "./data/notFoundData";
import { postSalesPageContent } from "./products/data/postSalesData";
import { productsPageContent } from "./products/data/productsData";
import { privacyPageContent } from "./legal/data/privacyData";
import { refundPageContent } from "./legal/data/refundData";
import { termsPageContent } from "./legal/data/termsData";
import {
  gstContent,
  itServicesContent,
  plansContent,
  pricingFaqContent,
  pricingHeroContent,
} from "./pricing/data/pricingData";
import { automationContent, heroContent } from "./home/data/homeData";
import { integrationsContent, journeyContent } from "./home/data/journeyData";
import { faqContent, supportContent, technologyContent } from "./home/data/sectionData";

export const getWebsiteData = cache(async (): Promise<WebsiteData> => {
  return {
    header: headerContent,
    footer: footerContent,
    home: {
      hero: heroContent,
      sections: {
        automation: automationContent,
        journey: journeyContent,
        integrations: integrationsContent,
        technology: technologyContent,
        support: supportContent,
        faq: faqContent,
      },
    },
    about: {
      hero: aboutHeroContent,
      technology: aboutTechnologyContent,
      clients: clientsContent,
      values: valuesContent,
      mission: missionContent,
      team: teamContent,
      faq: faqContent,
    },
    pricing: {
      hero: pricingHeroContent,
      plans: plansContent,
      services: itServicesContent,
      gst: gstContent,
      faq: pricingFaqContent,
    },
    culture: {
      hero: cultureHeroContent,
      intro: cultureIntroContent,
      values: cultureValuesContent,
      moments: momentsContent,
      careers: careersContent,
    },
    careers: {
      hero: careersHeroContent,
      expect: expectContent,
      roles: rolesContent,
      application: applicationContent,
    },
    faqs: {
      hero: faqHeroContent,
      browser: faqBrowserContent,
      contact: faqContactContent,
    },
    contact: {
      hero: contactHeroContent,
      channels: contactChannelsContent,
      message: contactMessageContent,
      offices: contactOfficesContent,
    },
    products: productsPageContent,
    postSales: postSalesPageContent,
    notFound: notFoundContent,
    comingSoon: comingSoonContent,
    terms: termsPageContent,
    refund: refundPageContent,
    privacy: privacyPageContent,
    blog: await getBlogData(),
  };
});
