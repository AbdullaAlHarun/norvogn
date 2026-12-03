import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
// Owner approved all four existing showroom images for public website use on
// 2026-12-03. Permission record: docs/task13-launch-readiness.md.
import exterior from "../../../../public/images/campers/exterior.webp";
import interior from "../../../../public/images/campers/interior.webp";
import lounge from "../../../../public/images/campers/lounge.webp";
import kitchenette from "../../../../public/images/campers/kitchenette.webp";
import ctaStyles from "@/components/home/home-quote-cta.module.css";
import styles from "./campers.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Campers.metadata");
  return pageMetadata({
    locale: await getLocale(),
    href: "/campere",
    title: t("title"),
    description: t("description"),
  });
}

export default async function CampersPage() {
  const locale = await getLocale();
  const t = await getTranslations("Campers");

  return (
    <main id="main-content" tabIndex={-1}>
      <Section background="warm" aria-labelledby="camper-title" className={styles.heroSection}>
        <Container className={`${styles.container} ${styles.hero}`}>
          <div className={styles.heroCopy}>
            <SectionHeading
              as="h1"
              id="camper-title"
              eyebrow={t("hero.eyebrow")}
              title={t("hero.heading")}
              description={t("hero.description")}
              className={styles.heroHeading}
            />
            <ButtonLink href="/kontakt" locale={locale} arrow className={styles.heroButton}>
              {t("quoteButton")}
            </ButtonLink>
          </div>
          <figure className={styles.heroPhoto}>
            <Image
              src={exterior}
              alt={t("hero.imageAlt")}
              sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, (min-width: 667px) 94vw, calc(100vw - 40px)"
              loading="eager"
              className={styles.image}
            />
            <figcaption className={styles.caption}>{t("hero.caption")}</figcaption>
          </figure>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="camper-introduction-title" className={styles.introduction}>
        <Container className={`${styles.container} ${styles.editorial}`}>
          <SectionHeading
            id="camper-introduction-title"
            eyebrow={t("introduction.eyebrow")}
            title={t("introduction.heading")}
            className={`${styles.heading} ${styles.introductionHeading}`}
          />
          <div className={styles.prose}>
            <p>{t("introduction.description")}</p>
            <p>{t("introduction.examples")}</p>
          </div>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="camper-interior-title" className={styles.interiorSection}>
        <Container className={styles.container}>
          <SectionHeading
            id="camper-interior-title"
            eyebrow={t("interior.eyebrow")}
            title={t("interior.heading")}
            description={t("interior.description")}
            className={styles.heading}
          />
          <div className={styles.gallery}>
            <figure className={styles.overview}>
              <div className={styles.photoFrame}>
                <Image
                  src={interior}
                  alt={t("interior.overviewAlt")}
                  fill
                  sizes="(min-width: 1408px) 861px, (min-width: 768px) 61vw, (min-width: 667px) 94vw, calc(100vw - 40px)"
                  className={styles.galleryImage}
                />
              </div>
              <figcaption className={styles.caption}>{t("interior.overviewCaption")}</figcaption>
            </figure>
            {([
              { key: "lounge", image: lounge },
              { key: "kitchenette", image: kitchenette },
            ] as const).map((photo) => (
              <figure key={photo.key}>
                <div className={styles.photoFrame}>
                  <Image
                    src={photo.image}
                    alt={t(`interior.${photo.key}Alt`)}
                    fill
                    sizes="(min-width: 1408px) 431px, (min-width: 768px) 30vw, (min-width: 667px) 94vw, calc(100vw - 40px)"
                    className={styles.galleryImage}
                  />
                </div>
                <figcaption className={styles.caption}>{t(`interior.${photo.key}Caption`)}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>

      <Section background="stone" aria-labelledby="camper-possibilities-title">
        <Container className={`${styles.container} ${styles.possibilities}`}>
          <SectionHeading
            id="camper-possibilities-title"
            eyebrow={t("possibilities.eyebrow")}
            title={t("possibilities.heading")}
            description={t("possibilities.description")}
            className={styles.heading}
          />
          <dl className={styles.topics}>
            {(["layout", "interior", "facilities", "customization"] as const).map((topic) => (
              <div key={topic}>
                <dt>{t(`possibilities.${topic}.heading`)}</dt>
                <dd>{t(`possibilities.${topic}.description`)}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section aria-labelledby="camper-quote-title" className={`${ctaStyles.section} ${styles.cta}`}>
        <Container>
          <div className={ctaStyles.inner}>
            <SectionHeading
              id="camper-quote-title"
              eyebrow={t("quotation.eyebrow")}
              title={t("quotation.heading")}
              description={t("quotation.description")}
              className={ctaStyles.heading}
            />
            <ButtonLink href="/kontakt" locale={locale} arrow className={ctaStyles.button}>
              {t("quoteButton")}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </main>
  );
}
