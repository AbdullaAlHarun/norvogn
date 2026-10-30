import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./buying-guide.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("BuyingGuide.metadata");

  return {
    title: t("title"),
    description: t("description"),
    robots: { index: false, follow: false },
  };
}

export default async function BuyingGuidePage() {
  const t = await getTranslations("BuyingGuide");

  const kitchenTopics = [
    { key: "cooking", image: "/images/home/food_trailer.png", crop: styles.cookingPhoto },
    { key: "water", image: "/images/customization/norvogn_trailer_interior_v2.png", crop: styles.waterIllustration },
    { key: "ventilation", image: "/images/home/food_trailer.png", crop: styles.ventilationPhoto },
    { key: "worktops", image: "/images/home/food_trailer.png", crop: styles.worktopsPhoto },
    { key: "electrical", image: "/images/home/food_trailer.png", crop: styles.electricalPhoto },
    { key: "exterior", image: "/images/contact/norvogn-contact-hero.png", crop: styles.exteriorPhoto },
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
            src="/images/contact/norvogn-contact-hero.png"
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
              {kitchenTopics.map(({ key, image, crop }) => (
                <li key={key} className={styles.kitchenCard}>
                  <div className={styles.cardMedia}>
                    {image ? (
                      <Image
                        src={image}
                        alt={t(`stage03.items.${key}.imageAlt`)}
                        fill
                        sizes="(min-width: 768px) 1100px, 1400px"
                        className={`${styles.cardImage} ${crop}`}
                      />
                    ) : <p className={styles.photoPending}>{t("stage03.photoPending")}</p>}
                    {key === "water" && <span className={styles.mediaLabel}>{t("stage03.illustrationLabel")}</span>}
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
              <p className={styles.followUpDescription}>{t(`stage${number}.description`)}</p>
            </div>
          </Container>
        </Section>
      ))}
    </main>
  );
}
