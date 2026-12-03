import type { MetadataRoute } from "next";
import { catalogueModels } from "@/data/catalogue";
import { localizedUrls, publicPagePaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = publicPagePaths.map((href) => localizedUrls(href));
  const products = catalogueModels.map(({ slug }) => localizedUrls({ pathname: "/matvogner/[slug]", params: { slug } }));

  return [...pages, ...products].flatMap((languages) => ["nb", "en"].map((locale) => ({
    url: languages[locale as "nb" | "en"],
    alternates: { languages },
  })));
}
