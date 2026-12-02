import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./home-hero.module.css";

export async function HomeHero() {
  const locale = await getLocale();
  const t = await getTranslations("HomeHero");

  return (
    <Section
      background="warm"
      spacing="compact"
      aria-labelledby="home-hero-title"
      className={styles.hero}
    >
      <Container className={styles.stage}>
        <div className={styles.content}>
          <SectionHeading
            as="h1"
            id="home-hero-title"
            eyebrow={t("eyebrow")}
            title={t("headline")}
            className={styles.intro}
          />

          <p className={styles.description}>{t("description")}</p>
          <div className={styles.actions}>
            <ButtonLink href="/be-om-tilbud" locale={locale} arrow>
              {t("requestQuote")}
            </ButtonLink>
            <ButtonLink href="/matvogner" locale={locale} variant="secondary" arrow>
              {t("exploreTrailers")}
            </ButtonLink>
          </div>
        </div>

        <figure className={styles.media}>
          <Image
            src="/images/home/norvogn-hero-refined.webp"
            alt={t("photoAlt")}
            width={2400}
            height={1500}
            sizes="(min-width: 1024px) 66vw, 100vw"
            preload
            className={styles.image}
          />
        </figure>
      </Container>
    </Section>
  );
}
