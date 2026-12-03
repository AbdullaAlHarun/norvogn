import Image from "next/image";
import type { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { company } from "@/data/company";
import { getPathname } from "@/i18n/navigation";
import type { routing } from "@/i18n/routing";
import styles from "./footer.module.css";

type FooterNavigationProps = {
  locale: Locale;
  heading: string;
  items: ReadonlyArray<{
    href: Exclude<keyof typeof routing.pathnames, "/matvogner/[slug]">;
    label: string;
    hash?: string;
  }>;
};

function FooterNavigation({ locale, heading, items }: FooterNavigationProps) {
  return (
    <nav aria-label={heading}>
      <h2 className={styles.heading}>{heading}</h2>
      <ul className={styles.links}>
        {items.map(({ href, label, hash }) => (
          <li key={href}>
            <a href={`${getPathname({ locale, href })}${hash ? `#${hash}` : ""}`}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export async function SiteFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  const year = new Intl.DateTimeFormat("nb", {
    year: "numeric",
    timeZone: "Europe/Oslo",
  }).format(new Date());

  const services = [
    { href: "/matvogner", label: t("catalogue") },
    { href: "/", hash: "home-customization-title", label: t("customization") },
    { href: "/be-om-tilbud", label: t("requestQuote") },
  ] as const;
  const companyLinks = [
    { href: "/om-oss", label: t("about") },
    { href: "/kontakt", label: t("contact") },
    { href: "/guider/kjopsguide", label: t("buyingGuide") },
    { href: "/guider/vanlige-sporsmal", label: t("faq") },
  ] as const;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.mainGrid}>
          <div className={styles.brand}>
            <a
              href={getPathname({ locale, href: "/" })}
              aria-label={t("home")}
              className={styles.logoLink}
            >
              <Image
                src="/brand/norvogn-light.svg"
                alt="Norvogn"
                width={749}
                height={234}
                className={styles.logo}
                unoptimized
              />
            </a>
            <p className={styles.statement}>{t("brandStatement")}</p>
            <p className={styles.slogan}>{t("slogan")}</p>
          </div>

          <div className={styles.linkGroups}>
            <FooterNavigation locale={locale} heading={t("services")} items={services} />
            <FooterNavigation locale={locale} heading={t("company")} items={companyLinks} />
          </div>

          <section aria-labelledby="footer-company-details" className={styles.identity}>
            <h2 id="footer-company-details" className={styles.heading}>
              {t("companyDetails")}
            </h2>
            <p className={styles.legalName}>{company.legalName}</p>
            <p>{t("organizationNumber", { number: company.organizationNumber })}</p>
            <address className={styles.address}>
              <span className="sr-only">{t("registeredAddress")}: </span>
              <span>{company.address.street}</span>
              <span>{company.address.postalCode} {company.address.locality}</span>
              <span>{t("country")}</span>
            </address>
            <p className={`${styles.links} ${styles.email}`}>
              <a href="mailto:post@norvogn.no">post@norvogn.no</a>
            </p>
          </section>
        </div>

        <div className={styles.bottomBar}>
          <p>{t("copyright", { year, companyName: company.legalName })}</p>
          <nav aria-label={t("legalNavigation")}>
            <a href={getPathname({ locale, href: "/personvern" })}>
              {t("privacyPolicy")}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
