import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { customerProjects } from "@/data/customer-projects";
import { CustomerProjectGallery } from "./customer-project-gallery";
import styles from "./customer-project-showcase.module.css";

export async function CustomerProjectShowcase() {
  const locale = await getLocale();
  const t = await getTranslations("CustomerProjects");

  return (
    <Section background="warm" spacing="compact" className={styles.section} aria-labelledby="customer-projects-title">
      <Container className={styles.container}>
        <div className={styles.intro}>
          <SectionHeading id="customer-projects-title" eyebrow={t("eyebrow")} title={t("heading")} className={styles.heading} />
          <p className={styles.introduction}>{t("introduction")}</p>
        </div>
        {customerProjects.map((project) => {
          const [lead, ...supporting] = project.photos;
          const titleId = `customer-project-${project.id}`;
          const title = t(`projects.${project.contentKey}.title`);
          const photographs = project.photos.map((photo) => ({
            ...photo,
            alt: t(`photos.${photo.id}.alt`),
            caption: t(`photos.${photo.id}.caption`),
          }));

          return (
            <article key={project.id} aria-labelledby={titleId} className={styles.project}>
              <div className={styles.gallery}>
                <figure className={styles.lead}>
                  <Image src={lead.src} alt={t(`photos.${lead.id}.alt`)} fill loading="lazy" sizes="(min-width: 1408px) 870px, (min-width: 768px) 62vw, calc(100vw - 40px)" />
                </figure>
                <div className={styles.support}>
                  {supporting.slice(0, 2).map((photo) => (
                    <figure key={photo.id}>
                      <Image src={photo.src} alt={t(`photos.${photo.id}.alt`)} fill loading="lazy" sizes="(min-width: 1408px) 435px, (min-width: 768px) 31vw, calc((100vw - 52px) / 2)" />
                    </figure>
                  ))}
                </div>
              </div>
              <div className={styles.details}>
                <div className={styles.description}>
                  <p className={styles.status}>{t("status")}</p>
                  <h3 id={titleId}>{title}</h3>
                  <p className={styles.projectDescription}>{t.rich(`projects.${project.contentKey}.description`, { models: (chunks) => <a href={getPathname({ locale, href: "/matvogner" })} className="underline underline-offset-4">{chunks}</a> })}</p>
                </div>
                <CustomerProjectGallery
                  photos={photographs}
                  title={title}
                  labels={{ open: t("gallery.open"), close: t("gallery.close"), previous: t("gallery.previous"), next: t("gallery.next"), position: photographs.map((_, index) => t("gallery.position", { current: index + 1, total: photographs.length })) }}
                />
              </div>
            </article>
          );
        })}
      </Container>
    </Section>
  );
}
