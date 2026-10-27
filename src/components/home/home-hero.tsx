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
        <SectionHeading
          as="h1"
          id="home-hero-title"
          eyebrow={t("eyebrow")}
          title={t("headline")}
          className={styles.intro}
        />

        <div className={styles.copy}>
          <p className={styles.description}>{t("description")}</p>
          <div className={styles.actions}>
            <ButtonLink href="/be-om-tilbud" locale={locale} arrow>
              {t("requestQuote")}
            </ButtonLink>
            <ButtonLink href="/matvogner" locale={locale} variant="text">
              {t("exploreTrailers")}
            </ButtonLink>
          </div>
        </div>

        <figure className={styles.media}>
          <Image
            src="/images/home/norvogn-hero.png"
            alt={t("photoAlt")}
            width={1586}
            height={992}
            sizes="(min-width: 1600px) 868px, (min-width: 1024px) calc(54.833vw - 10px), (min-width: 667px) 94vw, calc(100vw - 40px)"
            preload
            className={styles.image}
          />
        </figure>
      </Container>
    </Section>
  );
}
