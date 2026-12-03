import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPathname } from "@/i18n/navigation";
import styles from "./faq.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("FAQ.metadata");

  return pageMetadata({
    locale: await getLocale(),
    href: "/guider/vanlige-sporsmal",
    title: t("title"),
    description: t("description"),
  });
}

export default async function FAQPage() {
  const locale = await getLocale();
  const t = await getTranslations("FAQ");
  const contact = await getTranslations("Contact.faq.items");
  const guide = await getTranslations("BuyingGuide");

  // Share factual Contact answers; pricing has its own quotation-based explanation.
  function contactQuestion(key: "vehicles" | "customization" | "equipment" | "manufacturing" | "ordering") {
    return {
      id: key,
      question: contact(`${key}.question`),
      answer: contact(`${key}.answer`),
    };
  }

  const groups = [
    {
      key: "choice",
      items: [
        contactQuestion("vehicles"),
        {
          id: "comparison",
          question: t("items.comparison.question"),
          answer: `${guide("comparison.trailer.description")} ${guide("comparison.truck.description")}`,
        },
        contactQuestion("customization"),
        contactQuestion("equipment"),
      ],
    },
    {
      key: "process",
      items: [
        {
          id: "preparation",
          question: t("items.preparation.question"),
          answer: t.rich("items.preparation.answer", { guide: (chunks) => <a href={getPathname({ locale, href: "/guider/kjopsguide" })} className="underline underline-offset-4">{chunks}</a> }),
        },
        {
          id: "price",
          question: t("items.price.question"),
          answer: t.rich("items.price.answer", { quote: (chunks) => <a href={getPathname({ locale, href: "/be-om-tilbud" })} className="underline underline-offset-4">{chunks}</a> }),
        },
        contactQuestion("manufacturing"),
        contactQuestion("ordering"),
      ],
    },
  ] as const;

  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <Container className={styles.container}>
        <SectionHeading
          as="h1"
          id="faq-title"
          eyebrow={t("introduction.eyebrow")}
          title={t("introduction.heading")}
          description={t("introduction.description")}
          className={styles.heading}
        />

        <div className={styles.groups}>
          {groups.map((group) => (
            <section key={group.key} aria-labelledby={`faq-${group.key}-title`} className={styles.group}>
              <div className={styles.groupHeading}>
                <h2 id={`faq-${group.key}-title`}>{t(`groups.${group.key}.heading`)}</h2>
                <p>{t(`groups.${group.key}.description`)}</p>
              </div>
              <div className={styles.accordion}>
                {group.items.map((item) => (
                  <details key={item.id} id={`faq-${item.id}`} className={styles.item}>
                    <summary aria-controls={`faq-${item.id}-answer`}>
                      <span>{item.question}</span>
                      <span className={styles.indicator} aria-hidden="true" />
                    </summary>
                    <p id={`faq-${item.id}-answer`} className={styles.answer}>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section aria-labelledby="faq-contact-title" className={styles.contact}>
          <div>
            <h2 id="faq-contact-title">{t("contact.heading")}</h2>
            <p>{t("contact.description")}</p>
          </div>
          <ButtonLink href="/kontakt" locale={locale} variant="text" arrow>
            {t("contact.link")}
          </ButtonLink>
        </section>
      </Container>
    </main>
  );
}
