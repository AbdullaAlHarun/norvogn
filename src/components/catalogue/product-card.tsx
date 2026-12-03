import type { Locale } from "next-intl";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { catalogueModels } from "@/data/catalogue";
import { getCatalogueModelName } from "@/data/catalogue";
import { getPathname } from "@/i18n/navigation";
import { ModelArrow } from "./model-arrow";
import { ProductImage } from "./product-image";
import styles from "./catalogue.module.css";

export async function ProductCard({ model, locale, idPrefix = "model" }: {
  model: (typeof catalogueModels)[number];
  locale: Locale;
  idPrefix?: string;
}) {
  const t = await getTranslations({ locale, namespace: "Catalogue" });
  const name = getCatalogueModelName(model, locale);
  const id = `${idPrefix}-${model.id}`;

  return (
    <article className={styles.cardItem} aria-labelledby={`${id}-title`}>
      <Link
        href={getPathname({ locale, href: { pathname: "/matvogner/[slug]", params: { slug: model.slug } } })}
        prefetch={false}
        className={styles.card}
      >
        <ProductImage model={model} pending={t("imagePending")} imageAlt={t(`models.${model.key}.imageAlt`)} />
        <div className={styles.cardCopy}>
          <p className={styles.category}>{t(`categories.${model.category}`)}</p>
          <h3 id={`${id}-title`}>{name}</h3>
          <p className={styles.description}>{t(`models.${model.key}.description`)}</p>
          <span className={styles.modelLink}>
            <span id={`${id}-link`}>{t("viewModel")}</span>
            <ModelArrow />
          </span>
        </div>
      </Link>
    </article>
  );
}
