import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./product-categories.module.css";

const categories = [
  { key: "foodTrailers", href: "/matvogner", image: "/images/home/food_trailer.png" },
  { key: "foodTrucks", href: "/matvogner", image: "/images/home/food_truck.png" },
  { key: "campers", href: "/campere", image: "/images/campers/exterior.webp" },
] as const;

export async function ProductCategories() {
  const locale = await getLocale();
  const t = await getTranslations("ProductCategories");

  return (
    <Section background="warm" spacing="compact" className={styles.section} aria-labelledby="product-categories-title">
      <Container>
        <SectionHeading
          id="product-categories-title"
          title={t("heading")}
          description={t("introduction")}
          className={styles.heading}
        />

        <div className={styles.grid}>
          {categories.map(({ key, href, image }) => (
            <article
              key={key}
              className={styles.card}
              aria-labelledby={`category-${key}-title`}
            >
              <div className={styles.media}>
                <Image
                  src={image}
                  alt={t(`${key}.photoAlt`)}
                  fill
                  sizes="(min-width: 1408px) 421px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, calc(100vw - 40px)"
                  className={styles.image}
                />
              </div>
              <div className={styles.content}>
                <p className={styles.label}>{t(`${key}.label`)}</p>
                <h3 id={`category-${key}-title`} className={styles.title}>
                  {t(`${key}.title`)}
                </h3>
                <p className={styles.description}>{t(`${key}.description`)}</p>
                <ButtonLink
                  href={href}
                  locale={locale}
                  variant="text"
                  arrow
                  className={styles.link}
                >
                  {t(`${key}.link`)}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
