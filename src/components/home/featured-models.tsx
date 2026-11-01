import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredModels } from "@/data/featured-models";
import { getPathname } from "@/i18n/navigation";
import { ModelArrow } from "@/components/catalogue/model-arrow";
import styles from "./featured-models.module.css";

const catalogueDestination = {
  href: "/matvogner",
} as const;

export async function FeaturedModels() {
  const locale = await getLocale();
  const t = await getTranslations("FeaturedModels");
  const catalogue = await getTranslations("Catalogue");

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
        <div className={styles.grid}>
          {featuredModels.map(({ id, category, key, name, slug, image }) => (
            <article key={id} className={styles.model} aria-labelledby={`featured-${id}-title`}>
              <Link
                href={getPathname({ locale, href: { pathname: "/matvogner/[slug]", params: { slug } } })}
                prefetch={false}
                className={styles.cardLink}
              >
                <div className={styles.media}>
                  <Image
                    src={image.src}
                    alt={catalogue("imageAlt", { model: name })}
                    fill
                    sizes="(min-width: 1440px) 315px, (min-width: 1024px) 23vw, (min-width: 600px) 45vw, calc(100vw - 40px)"
                    className={styles.image}
                  />
                </div>
                <div className={styles.content}>
                  <p className={styles.category}>{catalogue(`categories.${category}`)}</p>
                  <h3 id={`featured-${id}-title`} className={styles.title}>
                    {name}
                  </h3>
                  <p className={styles.description}>{catalogue(`models.${key}.description`)}</p>
                  <span className={styles.link}>
                    <span id={`featured-${id}-link`}>{t("viewModel")}</span>
                    <ModelArrow />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className={styles.footer}>
          <ButtonLink {...catalogueDestination} locale={locale} variant="secondary" arrow className={styles.viewAll}>
            {t("viewAll")}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
