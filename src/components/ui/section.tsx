import type { ComponentPropsWithoutRef } from "react";
import styles from "./section.module.css";

export type SectionProps = ComponentPropsWithoutRef<"section"> & {
  background?: "none" | "warm" | "stone" | "dark";
  spacing?: "standard" | "compact";
};

export function Section({
  background = "none",
  spacing = "standard",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      {...props}
      className={[styles.section, styles[background], styles[spacing], className].filter(Boolean).join(" ")}
    />
  );
}
