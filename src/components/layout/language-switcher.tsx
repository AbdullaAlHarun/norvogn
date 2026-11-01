"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import type { Locale } from "next-intl";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import styles from "./header.module.css";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  norwegianLabel: string;
  englishLabel: string;
};

export function LanguageSwitcher({
  locale,
  label,
  norwegianLabel,
  englishLabel,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const params = useParams<{ slug?: string }>();
  const href = pathname === "/matvogner/[slug]" && params.slug
    ? { pathname: "/matvogner/[slug]" as const, params: { slug: params.slug } }
    : Object.hasOwn(routing.pathnames, pathname) && pathname !== "/matvogner/[slug]"
      ? pathname
      : "/";

  return (
    <nav aria-label={label} className={styles.languages}>
      {routing.locales.map((targetLocale, index) => {
        const languageLabel = targetLocale === "nb" ? norwegianLabel : englishLabel;
        const code = targetLocale === "nb" ? "NO" : "EN";

        return (
          <span key={targetLocale} className={styles.languageOption}>
            {index > 0 && <span aria-hidden="true" className={styles.languageDivider}>/</span>}
            {targetLocale === locale ? (
              <span
                aria-current="true"
                aria-label={`${code} – ${languageLabel}`}
                className={styles.currentLanguage}
              >
                {code}
              </span>
            ) : (
              <Link
                href={getPathname({ locale: targetLocale, href })}
                hrefLang={targetLocale}
                aria-label={`${code} – ${languageLabel}`}
                prefetch={false}
              >
                {code}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
