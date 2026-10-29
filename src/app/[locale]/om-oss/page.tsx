import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./about.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("About.metadata");

  return {
    title: t("title"),
    description: t("description"),
    robots: { index: false, follow: false },
  };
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
            className={styles.heroHeading}
          />
          <figure className={styles.media}>
            <Image
              src="/images/about/norvogn-about-hero.png"
              alt={locale === "nb"
                ? "Svart matvogn med åpen serveringsluke og to aksler ved en moderne industribygning med trekledning i kveldssol."
                : "Black food trailer with an open serving hatch and two axles beside a modern timber-clad industrial building in evening sunlight."}
              width={1536}
              height={1024}
              sizes="(min-width: 1600px) 698px, (min-width: 1024px) calc(44.963vw - 23px), (min-width: 667px) 94vw, calc(100vw - 40px)"
              loading="eager"
              className={styles.image}
            />
          </figure>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="about-introduction-title" className={styles.introduction}>
        <Container className={styles.introductionGrid}>
          <SectionHeading
            id="about-introduction-title"
            title={t("introduction.heading")}
            className={styles.introductionHeading}
          />
          <p className={styles.body}>{t("introduction.description")}</p>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="about-focus-title" className={styles.focus}>
        <Container>
          <div className={styles.focusInner}>
            <SectionHeading
              id="about-focus-title"
              title={t("focus.heading")}
              className={styles.focusHeading}
            />
            <ul className={styles.focusList}>
              {(["solutions", "customization", "communication"] as const).map((area) => (
                <li key={area} className={styles.focusItem}>
                  <h3>{t(`focus.${area}.heading`)}</h3>
                  <p>{t(`focus.${area}.description`)}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="about-contact-title" className={styles.closing}>
        <Container>
          <div className={styles.closingInner}>
            <SectionHeading
              id="about-contact-title"
              title={t("contact.heading")}
              className={styles.closingHeading}
            />
            <div className={styles.contactAction}>
              <ButtonLink href="/kontakt" locale={locale} aria-describedby="about-contact-notice">
                {t("contact.button")}
              </ButtonLink>
              <p id="about-contact-notice" className={styles.notice}>{t("contact.notice")}</p>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
