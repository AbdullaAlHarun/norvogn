import styles from "./section-heading.module.css";

export type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  align?: "start" | "center";
  id?: string;
  className?: string;
};

// The calling page selects the heading level and supplies already translated copy.
export function SectionHeading({
  title,
  eyebrow,
  description,
  as: Heading = "h2",
  align = "start",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <header className={[styles.group, styles[align], className].filter(Boolean).join(" ")}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <Heading id={id} className={styles.title} data-heading-level={Heading}>
        {title}
      </Heading>
      {description && <p className={styles.description}>{description}</p>}
    </header>
  );
}
