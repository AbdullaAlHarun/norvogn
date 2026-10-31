import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { CustomizationGallery } from "@/components/home/customization-gallery";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./home-customization.module.css";

const designViews = [
  { key: "exterior", src: "/images/customization/norvogn_trailer_exterior.png" },
  { key: "interior", src: "/images/customization/norvogn_trailer_interior_v2.png" },
  { key: "cutaway", src: "/images/customization/norvogn_trailer_cutaway.png" },
] as const;

export async function HomeCustomization() {
  const locale = await getLocale();
  const t = await getTranslations("HomeCustomization");
  const views = designViews.map(({ key, src }) => ({
    key,
    src,
    label: t(`views.${key}.label`),
    alt: t(`views.${key}.alt`),
  }));

  return (
    <Section background="warm" spacing="compact" className={styles.section} aria-labelledby="home-customization-title">
      <Container>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <SectionHeading
              id="home-customization-title"
              eyebrow={t("eyebrow")}
              title={t("heading")}
              description={t("description")}
              className={styles.heading}
            />
            <ButtonLink href="/guider/kjopsguide" hash="buying-guide-stage-03-title" locale={locale} arrow className={styles.cta}>
              {t("exploreCustomization")}
            </ButtonLink>
          </div>
          <CustomizationGallery views={views} selectionLabel={t("selectionLabel")} />
        </div>
      </Container>
    </Section>
  );
}
