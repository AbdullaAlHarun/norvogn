import { HomeHero } from "@/components/home/home-hero";
import { ProductCategories } from "@/components/home/product-categories";
import { FeaturedModels } from "@/components/home/featured-models";
import { HomeCustomization } from "@/components/home/home-customization";
import { CustomerProjectShowcase } from "@/components/home/customer-project-showcase";
import { HomeProcess } from "@/components/home/home-process";
import { HomeQuoteCta } from "@/components/home/home-quote-cta";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <HomeHero />
      <ProductCategories />
      <FeaturedModels />
      <HomeCustomization />
      <CustomerProjectShowcase />
      <HomeProcess />
      <HomeQuoteCta />
    </main>
  );
}
