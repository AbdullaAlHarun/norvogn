import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import styles from "./not-found.module.css";

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations("NotFound");

  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <title>{t("metadataTitle")}</title>
      <Container width="reading">
        <SectionHeading as="h1" eyebrow="404" title={t("heading")} description={t("description")} />
        <div className={styles.actions}>
          <ButtonLink href="/" locale={locale}>{t("home")}</ButtonLink>
          <ButtonLink href="/matvogner" locale={locale} variant="secondary">{t("catalogue")}</ButtonLink>
        </div>
      </Container>
    </main>
  );
}
