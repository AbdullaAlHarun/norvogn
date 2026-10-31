import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./home-quote-cta.module.css";

export async function HomeQuoteCta() {
  const locale = await getLocale();
  const t = await getTranslations("HomeQuoteCta");

  return (
    <Section className={styles.section} aria-labelledby="home-quote-cta-title">
      <Container>
        <div className={styles.inner}>
          <SectionHeading
            id="home-quote-cta-title"
            eyebrow={t("eyebrow")}
            title={t("heading")}
            description={t("description")}
            className={styles.heading}
          />
          <ButtonLink href="/be-om-tilbud" locale={locale} arrow className={styles.button}>
            {t("requestQuote")}
          </ButtonLink>
          <p className={styles.label}>{t("label")}</p>
        </div>
      </Container>
    </Section>
  );
}
