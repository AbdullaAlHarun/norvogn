import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPathname } from "@/i18n/navigation";
import styles from "./buying-guide.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("BuyingGuide.metadata");

  return pageMetadata({
    locale: await getLocale(),
    href: "/guider/kjopsguide",
    title: t("title"),
    description: t("description"),
  });
}

export default async function BuyingGuidePage() {
  const locale = await getLocale();
  const t = await getTranslations("BuyingGuide");

  const croppedImageSizes = "(min-width: 768px) 1100px, 1400px";
  const preparedImageSizes = "(min-width: 1440px) 274px, (min-width: 1200px) 20vw, (min-width: 768px) 30vw, (min-width: 560px) 45vw, calc(100vw - 40px)";
  const kitchenTopics = [
    { key: "cooking", image: "/images/home/food_trailer.png", crop: styles.cookingPhoto, sizes: croppedImageSizes },
    { key: "water", image: "/images/guides/water-system-norvogn.webp", crop: styles.preparedPhoto, sizes: preparedImageSizes },
    { key: "ventilation", image: "/images/guides/ventilation-norvogn.webp", crop: styles.preparedPhoto, sizes: preparedImageSizes },
    { key: "worktops", image: "/images/home/food_trailer.png", crop: styles.worktopsPhoto, sizes: croppedImageSizes },
    { key: "electrical", image: "/images/guides/ceiling-lighting-norvogn.webp", crop: styles.preparedPhoto, sizes: preparedImageSizes },
    { key: "exterior", image: "/images/contact/norvogn-contact-hero.png", crop: styles.exteriorPhoto, sizes: croppedImageSizes },
  ] as const;

  return (
    <main id="main-content" tabIndex={-1}>
      <Section background="warm" aria-labelledby="buying-guide-title" className={styles.hero}>
        <Container>
          <div className={styles.inner}>
            <SectionHeading
              as="h1"
              id="buying-guide-title"
              eyebrow={t("introduction.eyebrow")}
              title={t("introduction.heading")}
              description={t("introduction.description")}
              className={styles.heroHeading}
            />
          </div>
        </Container>
        <div className={styles.heroMedia}>
          <Image
            src="/images/guides/buying-guide-interior.webp"
            alt={t("introduction.imageAlt")}
            fill
            sizes="(min-width: 1024px) 72vw, 100vw"
            loading="eager"
            className={styles.heroImage}
          />
        </div>
      </Section>

      <Section background="warm" aria-labelledby="buying-guide-stage-01-title" className={styles.choice}>
        <Container>
          <div className={styles.choiceLayout}>
            <SectionHeading
              id="buying-guide-stage-01-title"
              eyebrow={t("stage01.label")}
              title={t("stage01.heading")}
              description={t("comparison.suitability")}
              className={styles.choiceHeading}
            />
            <div className={styles.choiceContent}>
              <div className={styles.choiceOptions}>
                {(["trailer", "truck"] as const).map((key) => (
                  <article key={key} aria-labelledby={`buying-guide-${key}-title`}>
                    <h3 id={`buying-guide-${key}-title`}>{t(`comparison.${key}.heading`)}</h3>
                    <p>{t(`comparison.${key}.description`)}</p>
                  </article>
                ))}
              </div>
              <p className={styles.choiceNote}>{t("comparison.customization")}</p>
            </div>
          </div>
        </Container>
      </Section>
      <Section background="warm" aria-labelledby="buying-guide-stage-02-title" className={styles.planning}>
        <Container>
          <div className={styles.planningLayout}>
            <div>
              <SectionHeading
                id="buying-guide-stage-02-title"
                eyebrow={t("stage02.label")}
                title={t("stage02.heading")}
                description={t("stage02.description")}
                className={styles.stageHeading}
              />
              <p className={styles.accentNote}>{t("stage02.configuration")}</p>
            </div>
            <ol className={styles.planningGrid} role="list">
              {(["dimensions", "workspace", "access", "storage", "location"] as const).map((item, index) => (
                <li key={item}>
                  <span className={styles.itemNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{t(`stage02.items.${item}.heading`)}</h3>
                  <p>{t(`stage02.items.${item}.description`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section background="stone" aria-labelledby="buying-guide-stage-03-title" className={styles.kitchen}>
        <Container>
          <div className={styles.kitchenLayout}>
            <div>
              <SectionHeading
                id="buying-guide-stage-03-title"
                eyebrow={t("stage03.label")}
                title={t("stage03.heading")}
                description={t("stage03.description")}
                className={styles.stageHeading}
              />
              <p className={styles.accentNote}>{t("stage03.confirmation")}</p>
            </div>
            <ul className={styles.kitchenItems}>
              {kitchenTopics.map(({ key, image, crop, sizes }) => (
                <li key={key} className={styles.kitchenCard}>
                  <div className={styles.cardMedia}>
                    {image ? (
                      <Image
                        src={image}
                        alt={t(`stage03.items.${key}.imageAlt`)}
                        fill
                        sizes={sizes}
                        className={`${styles.cardImage} ${crop}`}
                      />
                    ) : <p className={styles.photoPending}>{t("stage03.photoPending")}</p>}
                  </div>
                  <div className={styles.cardCopy}>
                    <h3>{t(`stage03.items.${key}.heading`)}</h3>
                    <p>{t(`stage03.items.${key}.description`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {(["04", "05", "06"] as const).map((number) => (
        <Section key={number} background="warm" aria-labelledby={`buying-guide-stage-${number}-title`} className={styles.followUp}>
          <Container>
            <div className={styles.followUpLayout}>
              <SectionHeading
                id={`buying-guide-stage-${number}-title`}
                eyebrow={t(`stage${number}.label`)}
                title={t(`stage${number}.heading`)}
                className={styles.followUpHeading}
              />
              <p className={styles.followUpDescription}>{number === "04" ? t.rich("stage04.description", {
                quote: (chunks) => <a href={getPathname({ locale, href: "/be-om-tilbud" })} className="underline underline-offset-4">{chunks}</a>,
                price: (chunks) => <a href={`${getPathname({ locale, href: "/guider/vanlige-sporsmal" })}#faq-price`} className="underline underline-offset-4">{chunks}</a>,
              }) : t(`stage${number}.description`)}</p>
            </div>
          </Container>
        </Section>
      ))}
    </main>
  );
}
