import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPathname } from "@/i18n/navigation";
import { QuoteForm } from "./_components/quote-form";
import styles from "./quote.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Quote.metadata");

  return pageMetadata({
    locale: await getLocale(),
    href: "/be-om-tilbud",
    title: t("title"),
    description: t("description"),
  });
}

function preferredModel(value: string | string[] | undefined): string {
  if (typeof value !== "string" || value.length > 100) return "";
  const model = value.trim().normalize("NFC");
  // This is an editable preference, never an HTML fragment or a trusted model ID.
  return /^[\p{L}\p{N}][\p{L}\p{N}\p{Pd} ._()/]{0,99}$/u.test(model) ? model : "";
}

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const locale = await getLocale();
  const t = await getTranslations("Quote");
  const messages = await getMessages();
  const query = await searchParams;

  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <Container className={styles.container}>
        <SectionHeading
          as="h1"
          id="quote-title"
          eyebrow={t("introduction.eyebrow")}
          title={t("introduction.heading")}
          description={t("introduction.description")}
          className={styles.heading}
        />
        <NextIntlClientProvider locale={locale} messages={{ QuoteForm: messages.QuoteForm, InquiryForm: messages.InquiryForm }}>
          <QuoteForm
            initialModel={preferredModel(query.model)}
            privacyHref={getPathname({ locale, href: "/personvern" })}
          />
        </NextIntlClientProvider>
      </Container>
    </main>
  );
}
