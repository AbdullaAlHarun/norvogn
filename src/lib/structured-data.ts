import "server-only";
import type { Locale } from "next-intl";
import { company } from "@/data/company";
import { localizedUrls, siteUrl } from "@/lib/seo";

export function organizationAndWebsite() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Norvogn",
        legalName: company.legalName,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/brand/norvogn-social-1200x630.png`,
        email: "post@norvogn.no",
        identifier: { "@type": "PropertyValue", propertyID: "Norwegian organization number", value: company.organizationNumber },
        address: {
          "@type": "PostalAddress",
          streetAddress: company.address.street,
          postalCode: company.address.postalCode,
          addressLocality: company.address.locality,
          addressCountry: "NO",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "Norvogn",
        inLanguage: ["nb", "en"],
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };
}

export function modelBreadcrumb({ locale, slug, name, catalogueLabel }: { locale: Locale; slug: string; name: string; catalogueLabel: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: catalogueLabel, item: localizedUrls("/matvogner")[locale] },
      { "@type": "ListItem", position: 2, name, item: localizedUrls({ pathname: "/matvogner/[slug]", params: { slug } })[locale] },
    ],
  };
}
