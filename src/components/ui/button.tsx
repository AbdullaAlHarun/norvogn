import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Locale } from "next-intl";
import { getPathname } from "@/i18n/navigation";
import styles from "./button.module.css";

export type ButtonVariant = "primary" | "secondary" | "text";

type ButtonStyleProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "small" | "medium";
  arrow?: boolean;
  className?: string;
};

export type ButtonProps = ButtonStyleProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof ButtonStyleProps>;

export type ButtonLinkProps = ButtonStyleProps &
  { hash?: string } &
  Omit<ComponentPropsWithoutRef<"a">, keyof ButtonStyleProps | "href"> &
  (
    | {
        href: Parameters<typeof getPathname>[0]["href"];
        locale: Locale;
        external?: false;
      }
    | {
        href: `https://${string}` | `http://${string}`;
        external: true;
        locale?: never;
      }
  );

function buttonClassName({
  variant = "primary",
  size = "medium",
  className,
}: Pick<ButtonStyleProps, "variant" | "size" | "className">) {
  return [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");
}

function ButtonContent({ children, arrow }: Pick<ButtonStyleProps, "children" | "arrow">) {
  return (
    <>
      <span className={styles.label}>{children}</span>
      {arrow && (
        <svg
          className={styles.arrow}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M6 18L18 6M6 6H18V18" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )}
    </>
  );
}

// Add event handlers from a Client Component when an action needs browser state.
export function Button({
  children,
  variant,
  size,
  arrow = false,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button {...props} type={type} className={buttonClassName({ variant, size, className })}>
      <ButtonContent arrow={arrow}>{children}</ButtonContent>
    </button>
  );
}

// Canonical localized anchors work on the server without a client locale provider.
export function ButtonLink({
  children,
  variant,
  size,
  arrow = false,
  className,
  href,
  hash,
  locale,
  external,
  target,
  rel,
  ...props
}: ButtonLinkProps) {
  const destination = external ? href : getPathname({ locale, href });
  const safeRel = target === "_blank" ? [rel, "noopener", "noreferrer"].filter(Boolean).join(" ") : rel;

  return (
    <a
      {...props}
      href={hash ? `${destination}#${hash}` : destination}
      target={target}
      rel={safeRel}
      className={buttonClassName({ variant, size, className })}
    >
      <ButtonContent arrow={arrow}>{children}</ButtonContent>
    </a>
  );
}
