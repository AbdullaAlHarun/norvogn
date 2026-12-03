import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import styles from "./contact.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Contact.metadata");

  return pageMetadata({
    locale: await getLocale(),
    href: "/kontakt",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ContactPage() {
  const locale = await getLocale();
  const t = await getTranslations("Contact");
  const messages = await getMessages();

  return (
    <main id="main-content" tabIndex={-1}>
      <Section background="warm" aria-labelledby="contact-title" className={styles.hero}>
        <Container>
          <div className={styles.inner}>
            <SectionHeading
              as="h1"
              id="contact-title"
              eyebrow={t("hero.eyebrow")}
              title={t("hero.heading")}
              description={t("hero.description")}
              className={styles.heading}
            />
            <figure className={styles.heroMedia}>
              <Image
                src="/images/contact/norvogn-contact-hero-authentic.webp"
                alt={t("hero.imageAlt")}
                width={2400}
                height={1600}
                sizes="(min-width: 1362px) 1280px, (min-width: 667px) 94vw, calc(100vw - 40px)"
                loading="eager"
                className={styles.heroImage}
              />
            </figure>
          </div>
        </Container>
      </Section>

      <Section background="warm" aria-label={t("contentLabel")} className={styles.content}>
        <Container>
          <div className={styles.grid}>
            <aside aria-labelledby="contact-company-title" className={styles.company}>
              <h2 id="contact-company-title">{company.legalName}</h2>
              <dl className={styles.details}>
                <div>
                  <dt>{t("details.email")}</dt>
                  <dd><a href="mailto:post@norvogn.no" className={styles.email}>post@norvogn.no</a></dd>
                </div>
                <div>
                  <dt>{t("details.organizationNumber")}</dt>
                  <dd>{company.organizationNumber}</dd>
                </div>
                <div>
                  <dt>{t("details.address")}</dt>
                  <dd>
                    <address>
                      {company.address.street}<br />
                      {company.address.postalCode} {company.address.locality}<br />
                      {t("details.country")}
                    </address>
                  </dd>
                </div>
              </dl>
              <section aria-labelledby="contact-quote-title" className={styles.quotePrompt}>
                <h3 id="contact-quote-title">{t("quotation.heading")}</h3>
                <p>{t("quotation.description")}</p>
              </section>
            </aside>
            <NextIntlClientProvider locale={locale} messages={{ ContactForm: messages.ContactForm, InquiryForm: messages.InquiryForm }}>
              <ContactForm />
            </NextIntlClientProvider>
          </div>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="contact-faq-title" className={styles.faq}>
        <Container>
          <div className={styles.faqInner}>
            <SectionHeading
              id="contact-faq-title"
              title={t("faq.heading")}
              className={styles.faqHeading}
            />
            <div className={styles.accordion}>
              {(["customization", "vehicles", "quotation", "manufacturing", "equipment", "ordering"] as const).map((item) => (
                <details key={item} className={styles.faqItem}>
                  <summary aria-controls={`contact-faq-${item}-answer`}>
                    <span>{t(`faq.items.${item}.question`)}</span>
                    <span className={styles.indicator} aria-hidden="true" />
                  </summary>
                  <p id={`contact-faq-${item}-answer`} className={styles.answer}>
                    {t(`faq.items.${item}.answer`)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
