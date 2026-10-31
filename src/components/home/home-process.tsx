import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./home-process.module.css";

const steps = ["idea", "customize", "proposal", "delivery"] as const;

const icons = {
  idea: (
    <>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
      <path d="M7 7h10M7 11h7" />
    </>
  ),
  customize: (
    <>
      <path d="m21.3 8.7-12.6 12.6a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4Z" />
      <path d="m4.5 13.5 2 2m1-5 2 2m1-5 2 2m1-5 2 2" />
    </>
  ),
  proposal: (
    <>
      <rect x="9" y="2" width="6" height="4" rx="1" />
      <path d="M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3" />
      <path d="m9 14 2 2 4-4" />
    </>
  ),
  delivery: (
    <>
      <path d="M5 17H2V3h13v14H9M15 7h4l3 4v6h-3M15 11h7" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </>
  ),
};

export async function HomeProcess() {
  const t = await getTranslations("HomeProcess");

  return (
    <Section background="warm" spacing="compact" className={styles.section} aria-labelledby="home-process-title">
      <Container>
        <div>
          <SectionHeading
            id="home-process-title"
            eyebrow={t("eyebrow")}
            title={t("heading")}
            className={styles.heading}
          />
          <ol className={styles.steps} role="list">
            {steps.map((step, index) => (
              <li key={step} className={styles.step}>
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <svg
                    className={styles.icon}
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    {icons[step]}
                  </svg>
                  <h3 className={styles.title}>{t(`steps.${step}.heading`)}</h3>
                  <p className={styles.description}>{t(`steps.${step}.description`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
