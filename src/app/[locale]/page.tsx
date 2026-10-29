import { HomeHero } from "@/components/home/home-hero";
import { ProductCategories } from "@/components/home/product-categories";
import { FeaturedModels } from "@/components/home/featured-models";
import { HomeCustomization } from "@/components/home/home-customization";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <HomeHero />
      <ProductCategories />
      <FeaturedModels />
      <HomeCustomization />
    </main>
  );
}
