import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredModels } from "@/data/featured-models";
import styles from "./featured-models.module.css";

// Use the working category section until catalogue pages are available.
const temporaryDestination = {
  href: "/",
  hash: "product-categories-title",
} as const;

export async function FeaturedModels() {
  const locale = await getLocale();
  const t = await getTranslations("FeaturedModels");
  const categories = await getTranslations("ProductCategories");

  return (
    <Section background="warm" spacing="compact" className={styles.section} aria-labelledby="featured-models-title">
      <Container>
        <SectionHeading
          id="featured-models-title"
          eyebrow={t("eyebrow")}
          title={t("heading")}
          description={t("description")}
          className={styles.heading}
        />
        <p className={styles.notice}>{t("temporaryNotice")}</p>

        <div className={styles.grid}>
          {featuredModels.map(({ id, category }) => (
            <article key={id} className={styles.model} aria-labelledby={`featured-${id}-title`}>
              <div className={styles.media}>
                <div className={styles.placeholder}>{t("photoPending")}</div>
              </div>
              <div className={styles.content}>
                <p className={styles.category}>{categories(`${category}.title`)}</p>
                <h3 id={`featured-${id}-title`} className={styles.title}>
                  {t(`models.${id}.name`)}
                </h3>
                <p className={styles.description}>{t(`models.${id}.description`)}</p>
                <ButtonLink
                  {...temporaryDestination}
                  locale={locale}
                  variant="text"
                  arrow
                  className={styles.link}
                  aria-labelledby={`featured-${id}-link featured-${id}-title`}
                >
                  <span id={`featured-${id}-link`}>{t("viewModel")}</span>
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.footer}>
          <ButtonLink {...temporaryDestination} locale={locale} variant="secondary" arrow className={styles.viewAll}>
            {t("viewAll")}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
