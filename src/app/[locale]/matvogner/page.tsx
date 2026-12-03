import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import catalogueHero from "../../../../public/images/catalogue/norvogn/bakas1-norvogn.webp";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CatalogueFilter } from "@/components/catalogue/catalogue-filter";
import { ProductCard } from "@/components/catalogue/product-card";
import { catalogueModels } from "@/data/catalogue";
import { getPathname } from "@/i18n/navigation";
import styles from "@/components/catalogue/catalogue.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Catalogue.metadata");
  return pageMetadata({ locale: await getLocale(), href: "/matvogner", title: t("title"), description: t("description") });
}

export default async function CataloguePage() {
  const locale = await getLocale();
  const t = await getTranslations("Catalogue");

  return (
    <main id="main-content" tabIndex={-1}>
      <section className={styles.hero} aria-labelledby="catalogue-title">
        <Container className={styles.container}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{t("hero.eyebrow")}</p>
            <h1 id="catalogue-title">{t("hero.heading")}</h1>
            <p className={styles.introduction}>{t.rich("hero.description", { project: (chunks) => <a href={`${getPathname({ locale, href: "/" })}#customer-projects-title`} className="underline underline-offset-4">{chunks}</a> })}</p>
            <div className={styles.actions}>
              <ButtonLink href="/be-om-tilbud" locale={locale} arrow>{t("quote")}</ButtonLink>
              <ButtonLink href="/guider/kjopsguide" locale={locale} variant="secondary" arrow>{t("hero.guide")}</ButtonLink>
            </div>
          </div>
        </Container>
        <div className={styles.heroMedia}>
          <Image src={catalogueHero} alt={t("models.bakas.imageAlt")} fill sizes="(min-width: 1024px) 68vw, 100vw" loading="eager" className={styles.heroImage} />
          <span className={styles.illustrationLabel}>{t("hero.illustration")}</span>
        </div>
      </section>

      <Container className={styles.container}>
        <ul className={styles.highlights} aria-label={t("highlights.label")}>
          {(["choice", "customization", "quotation"] as const).map((key) => (
            <li key={key}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                {key === "choice" ? <><path d="M5 10h26v19H5zM10 5h16v5M11 17h14M11 23h9" stroke="currentColor" strokeWidth="1.25" /></> : key === "customization" ? <><path d="M3 9h30M3 18h30M3 27h30" stroke="currentColor" strokeWidth="1.25" /><path d="M11 5v8M25 14v8M14 23v8" stroke="currentColor" strokeWidth="3" /></> : <><path d="M7 4h16l6 6v22H7zM23 4v7h6M12 17h12M12 23h8" stroke="currentColor" strokeWidth="1.25" /></>}
              </svg>
              <div><h2>{t(`highlights.${key}.heading`)}</h2><p>{t(`highlights.${key}.description`)}</p></div>
            </li>
          ))}
        </ul>
        <CatalogueFilter
          labels={{ heading: t("grid.heading"), filter: t("grid.filter"), categories: { all: t("categories.all"), trailer: t("categories.trailer"), truck: t("categories.truck"), kiosk: t("categories.kiosk") }, note: t("grid.note"), results: t("grid.results"), empty: t("grid.empty"), reset: t("grid.reset") }}
          cards={catalogueModels.map((model) => ({
            id: model.id,
            category: model.category,
            content: <ProductCard model={model} locale={locale} />,
          }))}
        />
      </Container>

      <section className={styles.quoteSection} aria-labelledby="catalogue-quote-title">
        <Container className={`${styles.container} ${styles.quoteInner}`}>
          <h2 id="catalogue-quote-title">{t("cta.heading")}</h2>
          <p>{t("cta.description")}</p>
          <ButtonLink href="/be-om-tilbud" locale={locale} arrow className={styles.quoteButton}>{t("quote")}</ButtonLink>
        </Container>
      </section>
    </main>
  );
}
