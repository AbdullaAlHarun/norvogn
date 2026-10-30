import { NextIntlClientProvider, type Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "./brand-logo";
import { HeaderNavigation } from "./header-navigation";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";
import styles from "./header.module.css";

function QuoteArrow() {
  return (
    <svg
      className={styles.quoteArrow}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 18L18 6M6 6H18V18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export async function SiteHeader({ locale }: { locale: Locale }) {
  const t = await getTranslations("Navigation");
  const items = [
    { href: "/matvogner", label: t("foodTrailers") },
    { href: "/foodtrucks", label: t("foodTrucks") },
    { href: "/guider/kjopsguide", label: t("buyingGuide") },
    { href: "/om-oss", label: t("about") },
    { href: "/kontakt", label: t("contact") },
  ] as const;

  const languageLabels = {
    locale,
    label: t("language"),
    norwegianLabel: t("norwegian"),
    englishLabel: t("english"),
  };

  return (
    <NextIntlClientProvider locale={locale} messages={null}>
      <a href="#main-content" className={styles.skipLink}>{t("skipToContent")}</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <BrandLogo label={t("home")} />
          <div className={styles.desktopNavigation}>
            <HeaderNavigation label={t("mainMenu")} items={items} />
            <LanguageSwitcher {...languageLabels} />
            <Link href="/be-om-tilbud" className={styles.quoteLink} prefetch={false}>
              {t("requestQuote")}
              <QuoteArrow />
            </Link>
          </div>
          <MobileMenu
            openLabel={t("openMenu")}
            closeLabel={t("closeMenu")}
            menuLabel={t("mainMenu")}
            logo={<BrandLogo label={t("home")} variant="light" />}
          >
            <HeaderNavigation label={t("mainMenu")} items={items} variant="mobile" />
            <div className={styles.menuActions}>
              <LanguageSwitcher {...languageLabels} />
              <Link href="/be-om-tilbud" className={styles.quoteLink} prefetch={false}>
                {t("requestQuote")}
                <QuoteArrow />
              </Link>
            </div>
          </MobileMenu>
        </div>
      </header>
    </NextIntlClientProvider>
  );
}
