import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import operator from "../../../../public/images/about/founders/operator.webp";
import streetFood from "../../../../public/images/about/founders/street-food.webp";
import trailer from "../../../../public/images/about/founders/antiochia-trailer.webp";
import setting from "../../../../public/images/about/founders/antiochia-setting.webp";
import ctaStyles from "@/components/home/home-quote-cta.module.css";
import styles from "./about.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("About.metadata");
  return pageMetadata({
    locale: await getLocale(),
    href: "/om-oss",
    title: t("title"),
    description: t("description"),
  });
}

export default async function AboutPage() {
  const locale = await getLocale();
  const t = await getTranslations("About");

  return (
    <main id="main-content" tabIndex={-1}>
      <Section background="warm" aria-labelledby="about-title" className={styles.heroSection}>
        <Container className={styles.hero}>
          <SectionHeading
            as="h1"
            id="about-title"
            eyebrow={t("hero.eyebrow")}
            title={t("hero.heading")}
            description={t("hero.description")}
            className={styles.heroHeading}
          />
          <figure className={styles.media}>
            <Image
              src={trailer}
              alt={t("hero.imageAlt")}
              fill
              sizes="(min-width: 1600px) 698px, (min-width: 1024px) calc(44.963vw - 23px), (min-width: 667px) 94vw, calc(100vw - 40px)"
              loading="eager"
              className={styles.image}
            />
          </figure>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="about-story-title" className={styles.story}>
        <Container className={styles.editorial}>
          <figure className={styles.storyPhotos}>
            <Image
              src={operator}
              alt={t("story.operatorAlt")}
              sizes="(min-width: 1500px) 330px, (min-width: 1024px) 23vw, (min-width: 768px) 390px, 52vw"
              className={styles.portrait}
            />
            <Image
              src={streetFood}
              alt={t("story.foodAlt")}
              sizes="(min-width: 1500px) 230px, (min-width: 1024px) 16vw, (min-width: 768px) 270px, 38vw"
              className={`${styles.portrait} ${styles.supportingPhoto}`}
            />
            <figcaption className={styles.caption}>{t("story.caption")}</figcaption>
          </figure>
          <div className={styles.copy}>
            <SectionHeading
              id="about-story-title"
              eyebrow={t("story.eyebrow")}
              title={t("story.heading")}
              className={styles.editorialHeading}
            />
            <div className={styles.prose}>
              {(["introduction", "experience", "foodSafety", "foundation"] as const).map((paragraph) => (
                <p key={paragraph}>{t(`story.${paragraph}`)}</p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section background="stone" aria-labelledby="about-mission-title" className={styles.mission}>
        <Container className={styles.editorial}>
          <div className={styles.copy}>
            <SectionHeading
              id="about-mission-title"
              eyebrow={t("mission.eyebrow")}
              title={t("mission.heading")}
              className={styles.editorialHeading}
            />
            <div className={styles.prose}>
              <p>{t("mission.introduction")}</p>
              <p>{t("mission.description")}</p>
              <p className={styles.missionStatement}>{t("mission.statement")}</p>
            </div>
          </div>
          <figure className={styles.missionPhotos}>
            <Image
              src={trailer}
              alt={t("mission.trailerAlt")}
              sizes="(min-width: 1500px) 340px, (min-width: 1024px) 23vw, (min-width: 768px) 390px, 52vw"
              className={styles.portrait}
            />
            <Image
              src={setting}
              alt={t("mission.settingAlt")}
              sizes="(min-width: 1500px) 250px, (min-width: 1024px) 17vw, (min-width: 768px) 290px, 38vw"
              className={`${styles.portrait} ${styles.supportingPhoto}`}
            />
            <figcaption className={styles.caption}>{t("mission.caption")}</figcaption>
          </figure>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="about-reasons-title">
        <Container className={styles.contentContainer}>
          <SectionHeading
            id="about-reasons-title"
            title={t("reasons.heading")}
            className={styles.editorialHeading}
          />
          <ol className={styles.reasonList} role="list">
            {(["foodSafety", "workflow", "support"] as const).map((reason, index) => (
              <li key={reason} className={styles.reason}>
                <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{t(`reasons.${reason}.heading`)}</h3>
                <p>{t(`reasons.${reason}.description`)}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section aria-labelledby="about-quote-title" className={ctaStyles.section}>
        <Container>
          <div className={ctaStyles.inner}>
            <SectionHeading
              id="about-quote-title"
              eyebrow={t("quotation.eyebrow")}
              title={t("quotation.heading")}
              description={t("quotation.description")}
              className={ctaStyles.heading}
            />
            <ButtonLink href="/be-om-tilbud" locale={locale} arrow className={ctaStyles.button}>
              {t("quotation.button")}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </main>
  );
}
