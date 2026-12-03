import "server-only";
import type { Metadata } from "next";
import type { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";

export const siteUrl = "https://norvogn.no";

// Actual V1 pages only: exclude unused route aliases, previews, queries and errors.
export const publicPagePaths = [
  "/", "/matvogner", "/campere", "/guider/kjopsguide",
  "/guider/vanlige-sporsmal", "/om-oss", "/kontakt", "/be-om-tilbud", "/personvern",
] as const;

type PageHref = Parameters<typeof getPathname>[0]["href"];
type SocialPhoto = { src: string; width: number; height: number; alt: string };

export function localizedUrls(href: PageHref) {
  const nb = new URL(getPathname({ locale: "nb", href }), siteUrl).href;
  const en = new URL(getPathname({ locale: "en", href }), siteUrl).href;
  return { nb, en, "x-default": nb };
}

export async function pageMetadata({ locale, href, title, description, image }: {
  locale: Locale;
  href: PageHref;
  title: string;
  description: string;
  image?: SocialPhoto;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const languages = localizedUrls(href);
  const photo = image ?? {
    src: "/images/customer-projects/classic/open-hatch.webp",
    width: 1137,
    height: 852,
    alt: t("socialImageAlt"),
  };
  const socialImage = { url: new URL(photo.src, siteUrl).href, width: photo.width, height: photo.height, alt: photo.alt };
  const brandImage = { url: `${siteUrl}/brand/norvogn-social-1200x630.png`, width: 1200, height: 630, alt: t("socialBrandAlt") };

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: languages[locale], languages },
    // Launch protection is deliberate and must only change with explicit approval.
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: "Norvogn",
      title,
      description,
      url: languages[locale],
      locale: locale === "nb" ? "nb_NO" : "en_GB",
      alternateLocale: locale === "nb" ? "en_GB" : "nb_NO",
      images: [socialImage, brandImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}
