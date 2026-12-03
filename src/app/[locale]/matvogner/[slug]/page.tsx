import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { modelBreadcrumb } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/catalogue/product-card";
import { ProductGallery } from "@/components/catalogue/product-gallery";
import { ProductFeatures } from "@/components/catalogue/product-features";
import { catalogueModels, getCatalogueModel, getCatalogueModelName, getRelatedModels } from "@/data/catalogue";
import { getPathname } from "@/i18n/navigation";
import cardStyles from "@/components/catalogue/catalogue.module.css";
import styles from "@/components/catalogue/product-detail.module.css";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return catalogueModels.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const model = getCatalogueModel((await params).slug);
  if (!model) notFound();
  const t = await getTranslations("Catalogue");
  const locale = await getLocale();
  return pageMetadata({
    locale,
    href: { pathname: "/matvogner/[slug]", params: { slug: model.slug } },
    title: t(`models.${model.key}.metaTitle`),
    description: t(`models.${model.key}.metaDescription`),
    image: model.image ? { ...model.image, alt: t(`models.${model.key}.imageAlt`) } : undefined,
  });
}

export default async function ModelPage({ params }: Props) {
  const model = getCatalogueModel((await params).slug);
  if (!model) notFound();
  const locale = await getLocale();
  const name = getCatalogueModelName(model, locale);
  const t = await getTranslations("Catalogue");
  const detail = await getTranslations("ProductDetail");
  const quoteHref = { pathname: "/be-om-tilbud", query: { model: name } } as const;
  const photographs = model.photographs.map(({ src, width, height }, index) => ({
    src, width, height,
    alt: model.key === "compact"
      ? t(`models.compact.galleryAlt.${(["exterior", "side", "interior", "reverse", "workArea"] as const)[index]}`)
      : t(`models.${model.key}.imageAlt`),
    thumbnailLabel: detail("gallery.thumbnail", { model: name, number: index + 1 }),
  }));

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={modelBreadcrumb({ locale, slug: model.slug, name, catalogueLabel: t("detail.back") })} />
      <Container className={styles.container}>
        <nav aria-label={detail("breadcrumb")} className={styles.breadcrumb}>
          <ol>
            <li><Link href={getPathname({ locale, href: "/matvogner" })} prefetch={false}>{t("detail.back")}</Link></li>
            <li aria-current="page">{name}</li>
          </ol>
        </nav>

        <section className={styles.introduction} aria-labelledby="product-title">
          <div className={styles.introductionCopy}>
            <p className={styles.eyebrow}>{t(`categories.${model.category}`)}</p>
            <h1 id="product-title">{name}</h1>
            <p className={styles.description}>{t(`models.${model.key}.description`)}</p>
            <ButtonLink href={quoteHref} locale={locale} arrow>{t("quote")}</ButtonLink>
          </div>
          <ProductGallery key={model.slug} photographs={photographs} heading={detail("gallery.heading")} caption={name} />
        </section>

        <section className={styles.overview} aria-labelledby="model-overview-title">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{detail("overview.eyebrow")}</p>
            <h2 id="model-overview-title">{detail("overview.heading")}</h2>
            <Link href={getPathname({ locale, href: "/guider/kjopsguide" })} prefetch={false} className={styles.guideLink}>{detail("overview.guide")}</Link>
          </div>
          <div>
            <dl className={styles.overviewContent}>
              <div><dt>{detail("overview.design")}</dt><dd>{detail(`models.${model.key}.design`)}</dd></div>
              <div><dt>{detail("overview.use")}</dt><dd>{detail(`models.${model.key}.use`)}</dd></div>
            </dl>
            {model.category === "unconfirmed" && <p className={styles.configurationNote}>{detail("overview.configuration")}</p>}
          </div>
        </section>
        <ProductFeatures features={model.source.details?.features} />
      </Container>

      <section className={styles.customization} aria-labelledby="product-customization-title">
        <Container className={`${styles.container} ${styles.editorialLayout}`}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{detail("customization.eyebrow")}</p>
            <h2 id="product-customization-title">{detail("customization.heading")}</h2>
            <p>{detail.rich("customization.description", { customization: (chunks) => <a href={`${getPathname({ locale, href: "/" })}#home-customization-title`} className="underline underline-offset-4">{chunks}</a> })}</p>
          </div>
          <div className={styles.customizationGrid}>
            {(["layout", "equipment", "storage", "finish"] as const).map((key) => (
              <div key={key}>
                <h3>{detail(`customization.${key}.heading`)}</h3>
                <p>{detail(`customization.${key}.description`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.quoteSection} aria-labelledby="product-quote-title">
        <Container className={`${styles.container} ${styles.quoteInner}`}>
          <div>
            <p className={styles.eyebrow}>{detail("quotation.eyebrow")}</p>
            <h2 id="product-quote-title">{detail("quotation.heading")}</h2>
            <p className={styles.quoteDescription}>{detail("quotation.description", { model: name })}</p>
          </div>
          <ButtonLink href={quoteHref} locale={locale} arrow className={styles.quoteButton}>{t("quote")}</ButtonLink>
        </Container>
      </section>

      <section className={styles.related} aria-labelledby="related-models-title">
        <Container className={styles.container}>
          <div className={styles.relatedHeading}>
            <div className={styles.sectionHeading}>
              <p className={styles.eyebrow}>{detail("related.eyebrow")}</p>
              <h2 id="related-models-title">{detail("related.heading")}</h2>
            </div>
            <ButtonLink href="/matvogner" locale={locale} variant="text" arrow>{detail("related.all")}</ButtonLink>
          </div>
          <ul className={cardStyles.grid}>
            {getRelatedModels(model.id).map((related) => (
              <li key={related.id}><ProductCard model={related} locale={locale} idPrefix="related" /></li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
