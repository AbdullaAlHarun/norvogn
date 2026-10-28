import { HomeHero } from "@/components/home/home-hero";
import { ProductCategories } from "@/components/home/product-categories";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <HomeHero />
      <ProductCategories />
    </main>
  );
}
