import type { ComponentPropsWithoutRef } from "react";
import styles from "./container.module.css";

export type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  width?: "wide" | "reading" | "full";
};

export function Container({ width = "wide", className, ...props }: ContainerProps) {
  return (
    <div
      {...props}
      className={[styles.container, styles[width], className].filter(Boolean).join(" ")}
    />
  );
}
