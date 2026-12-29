import FaqSection from "@/website/components/faq/FaqSection";
import HeroSection from "@/website/components/hero/HeroSection";
import { ScrollEnhancements } from "@/website/components/home/ScrollEnhancements";
import ProductSuiteSection from "@/website/components/products/ProductSuiteSection";
import type { ProductsPageData } from "@/website/types/products";

export default function ProductsPageContent({ data }: { data: ProductsPageData }) {
  return (
    <>
      <HeroSection variant="page" content={data.hero} />
      <ProductSuiteSection content={data.suite} />
      <FaqSection content={data.faq} />
      <ScrollEnhancements />
    </>
  );
}
