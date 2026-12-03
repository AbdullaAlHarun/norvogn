import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/home/home-hero";
import { ProductCategories } from "@/components/home/product-categories";
import { FeaturedModels } from "@/components/home/featured-models";
import { HomeCustomization } from "@/components/home/home-customization";
import { CustomerProjectShowcase } from "@/components/home/customer-project-showcase";
import { HomeProcess } from "@/components/home/home-process";
import { HomeQuoteCta } from "@/components/home/home-quote-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationAndWebsite } from "@/lib/structured-data";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return pageMetadata({ locale: await getLocale(), href: "/", title: t("title"), description: t("description") });
}

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={organizationAndWebsite()} />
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
