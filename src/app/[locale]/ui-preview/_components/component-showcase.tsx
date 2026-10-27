import { getLocale, getTranslations } from "next-intl/server";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { ActionDemo } from "./action-demo";
import styles from "../preview.module.css";

export async function ComponentShowcase() {
  const locale = await getLocale();
  const t = await getTranslations("UIPreview");

  return (
    <main id="main-content" tabIndex={-1}>
      <Section background="warm" spacing="compact" aria-labelledby="preview-title">
        <Container>
          <SectionHeading
            as="h1"
            id="preview-title"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
          <nav aria-label={t("languageNavigation")} className={styles.languages}>
            {routing.locales.map((language) => (
              <a
                key={language}
                href={`${getPathname({ locale: language, href: "/" }).replace(/\/$/, "")}/ui-preview`}
                hrefLang={language}
                aria-current={language === locale ? "page" : undefined}
                rel="nofollow"
              >
                {language === "nb" ? t("norwegian") : t("english")}
              </a>
            ))}
          </nav>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="preview-buttons">
        <Container>
          <SectionHeading
            id="preview-buttons"
            title={t("buttonsTitle")}
            description={t("buttonsDescription")}
          />
          <div className={styles.examples}>
            <div>
              <SectionHeading as="h3" title={t("linksTitle")} />
              <div className={styles.row}>
                <ButtonLink href="/" locale={locale} arrow>{t("primary")}</ButtonLink>
                <ButtonLink href="/" locale={locale} variant="secondary">{t("secondary")}</ButtonLink>
                <ButtonLink href="/" locale={locale} variant="text" arrow>{t("text")}</ButtonLink>
                <ButtonLink
                  href="https://nextjs.org/docs"
                  external
                  target="_blank"
                  variant="text"
                  arrow
                >
                  {t("external")}
                </ButtonLink>
              </div>
              <p className={styles.note}>{t("linkHint")}</p>
            </div>
            <div>
              <SectionHeading as="h3" title={t("sizesTitle")} />
              <div className={styles.row}>
                <ButtonLink href="/" locale={locale} size="small" arrow>{t("small")}</ButtonLink>
                <ButtonLink href="/" locale={locale} arrow>{t("medium")}</ButtonLink>
              </div>
            </div>
            <div>
              <SectionHeading as="h3" title={t("actionTitle")} />
              <div className={styles.row}>
                <ActionDemo
                  showLabel={t("showFeedback")}
                  hideLabel={t("hideFeedback")}
                  feedback={t("feedback")}
                />
              </div>
            </div>
            <div>
              <SectionHeading as="h3" title={t("disabledTitle")} />
              <div className={styles.row}>
                <Button disabled arrow>{t("disabledPrimary")}</Button>
                <Button variant="secondary" disabled>{t("disabledSecondary")}</Button>
                <Button variant="text" disabled arrow>{t("disabledText")}</Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section background="stone" aria-labelledby="preview-containers">
        <Container>
          <SectionHeading
            id="preview-containers"
            title={t("containersTitle")}
            description={t("containersDescription")}
          />
        </Container>
        <div className={styles.examples}>
          <Container className={styles.containerSample} data-preview-container="wide">
            <SectionHeading as="h3" title={t("wideTitle")} description={t("wideDescription")} />
          </Container>
          <Container width="reading" className={styles.containerSample} data-preview-container="reading">
            <SectionHeading as="h3" title={t("readingTitle")} description={t("readingDescription")} />
          </Container>
          <Container width="full" className={styles.containerSample} data-preview-container="full">
            <SectionHeading as="h3" title={t("fullTitle")} description={t("fullDescription")} />
          </Container>
        </div>
      </Section>

      <Section background="dark" aria-labelledby="preview-dark">
        <Container>
          <SectionHeading id="preview-dark" title={t("darkTitle")} description={t("darkDescription")} />
          <div className={styles.row}>
            <ButtonLink href="/" locale={locale} arrow>{t("primary")}</ButtonLink>
            <ButtonLink href="/" locale={locale} variant="secondary">{t("secondary")}</ButtonLink>
            <ButtonLink href="/" locale={locale} variant="text" arrow>{t("text")}</ButtonLink>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="preview-headings">
        <Container>
          <SectionHeading
            id="preview-headings"
            align="center"
            title={t("headingsTitle")}
            description={t("headingsDescription")}
          />
          <div className={styles.examples}>
            <SectionHeading
              as="h3"
              align="center"
              eyebrow={t("centeredEyebrow")}
              title={t("centeredTitle")}
              description={t("centeredDescription")}
            />
            <Container width="reading">
              <SectionHeading as="h3" title={t("nestedTitle")} description={t("nestedDescription")} />
            </Container>
          </div>
        </Container>
      </Section>
    </main>
  );
}
