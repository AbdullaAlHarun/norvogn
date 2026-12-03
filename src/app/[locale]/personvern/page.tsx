import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import styles from "./privacy.module.css";

const sections = [
  "controller",
  "data",
  "purposes",
  "retention",
  "recipients",
  "transfers",
  "cookies",
  "rights",
  "complaints",
  "changes",
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Privacy.metadata");

  return pageMetadata({
    locale: await getLocale(),
    href: "/personvern",
    title: t("title"),
    description: t("description"),
  });
}

export default async function PrivacyPage() {
  const t = await getTranslations("Privacy");

  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <Container width="reading">
        <article aria-labelledby="privacy-title" className={styles.policy}>
          <header className={styles.header}>
            <h1 id="privacy-title">{t("title")}</h1>
            <p className={styles.updated}>
              {t("lastUpdated")} <time dateTime="2026-12-03">{t("date")}</time>
            </p>
            <p className={styles.introduction}>{t("introduction")}</p>
          </header>

          {sections.map((section, index) => (
            <section key={section} aria-labelledby={`privacy-${section}`} className={styles.section}>
              <h2 id={`privacy-${section}`}>
                {index + 1}. {t(`sections.${section}.heading`)}
              </h2>
              {t.rich(`sections.${section}.body`, {
                p: (chunks) => <p>{chunks}</p>,
                strong: (chunks) => <strong>{chunks}</strong>,
                ul: (chunks) => <ul>{chunks}</ul>,
                li: (chunks) => <li>{chunks}</li>,
                address: (chunks) => <address>{chunks}</address>,
                br: () => <br />,
                email: (chunks) => <a href="mailto:post@norvogn.no">{chunks}</a>,
                authority: (chunks) => <a href="https://www.datatilsynet.no/">{chunks}</a>,
                cloudflare: (chunks) => <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">{chunks}</a>,
                resend: (chunks) => <a href="https://resend.com/security/gdpr">{chunks}</a>,
                domene: (chunks) => <a href="https://www.domene.no/brukerbetingelser/">{chunks}</a>,
                legalName: company.legalName,
                organizationNumber: company.organizationNumber,
                street: company.address.street,
                postalCode: company.address.postalCode,
                locality: company.address.locality,
              })}
            </section>
          ))}
        </article>
      </Container>
    </main>
  );
}
